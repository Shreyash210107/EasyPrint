
const express = require('express');
const crypto = require('crypto');
const multer = require('multer');
const router = express.Router();

const supabase = require('../config/supabase');

// ==========================================
// PDF UPLOAD CONFIGURATION
// ==========================================

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 10
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed.'));
    }

    cb(null, true);
  }
});

// ==========================================
// ALLOWED ORDER STATUSES
// ==========================================

const allowedStatuses = [
  'Pending',
  'Processing',
  'Ready for Collection',
  'Completed',
  'Cancelled'
];

// ==========================================
// VALIDATE PDF SIGNATURE
// ==========================================

const isValidPdf = (buffer) => {
  if (!Buffer.isBuffer(buffer) || buffer.length < 5) {
    return false;
  }

  return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
};

// ==========================================
// VERIFY ADMIN AUTHENTICATION
// ==========================================

const verifyAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    const token = authHeader.split(' ')[1];

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.'
      });
    }

    const adminEmail = process.env.ADMIN_EMAIL;

    if (
      !adminEmail ||
      data.user.email?.toLowerCase() !== adminEmail.trim().toLowerCase()
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to access the admin dashboard.'
      });
    }

    req.admin = data.user;
    next();

  } catch (error) {
    console.error('ADMIN AUTHENTICATION ERROR:', error);

    return res.status(401).json({
      success: false,
      message: 'Authentication failed.'
    });
  }
};

// ==========================================
// FORMAT ORDER RESPONSE
// ==========================================

const formatOrder = (order) => ({
  id: order.id,
  orderToken: order.order_token,
  customerName: order.customer_name,
  mobile: order.mobile,
  status: order.status,
  documents: order.documents,
  createdAt: order.created_at
});

// ==========================================
// CUSTOMER: CREATE ORDER
// ==========================================

router.post(
  '/',
  (req, res, next) => {
    upload.array('files', 10)(req, res, (error) => {
      if (error) {
        console.error('FILE UPLOAD VALIDATION ERROR:', error);

        return res.status(400).json({
          success: false,
          message: error.message || 'File upload validation failed.'
        });
      }

      next();
    });
  },
  async (req, res) => {

    const uploadedPaths = [];

    try {
      // Validate customer information

      const customerName =
        typeof req.body.customerName === 'string'
          ? req.body.customerName.trim()
          : '';

      const mobile =
        typeof req.body.mobile === 'string'
          ? req.body.mobile.trim()
          : '';

      if (
        !customerName ||
        customerName.length > 100 ||
        !/^\d{10}$/.test(mobile)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid name and 10-digit mobile number.'
        });
      }

      // Parse document information

      let documents;

      try {
        documents = JSON.parse(req.body.documents || '[]');
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Invalid document information.'
        });
      }

      if (
        !Array.isArray(documents) ||
        documents.length === 0 ||
        documents.length > 10
      ) {
        return res.status(400).json({
          success: false,
          message: 'Please select between 1 and 10 documents.'
        });
      }

      // Validate uploaded files

      if (
        !req.files ||
        req.files.length === 0 ||
        req.files.length !== documents.length
      ) {
        return res.status(400).json({
          success: false,
          message: 'Please upload all selected PDF files.'
        });
      }

      // Validate all PDFs and metadata before uploading

      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const document = documents[i];

        if (!isValidPdf(file.buffer)) {
          return res.status(400).json({
            success: false,
            message: `${file.originalname} is not a valid PDF file.`
          });
        }

        if (
          !document ||
          typeof document.fileName !== 'string' ||
          !document.fileName.trim() ||
          document.fileName.length > 255 ||
          !document.settings ||
          typeof document.settings !== 'object' ||
          Array.isArray(document.settings)
        ) {
          return res.status(400).json({
            success: false,
            message: 'Invalid document information.'
          });
        }
      }

      // Generate original SX token format

      const orderToken =
        'SX' + crypto.randomBytes(4).toString('hex').toUpperCase();

      console.log('Creating order:', orderToken);

      const savedDocuments = [];

      // Upload PDFs to Supabase Storage

      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const document = documents[i];

        const storagePath =
          `${orderToken}/${crypto.randomUUID()}.pdf`;

        const { error: uploadError } = await supabase.storage
          .from('customer-documents')
          .upload(storagePath, file.buffer, {
            contentType: 'application/pdf',
            upsert: false
          });

        if (uploadError) {
          console.error('SUPABASE STORAGE ERROR:', uploadError);
          throw uploadError;
        }

        uploadedPaths.push(storagePath);

        savedDocuments.push({
          fileName: document.fileName.trim(),
          fileSize: file.size,
          settings: document.settings,
          storagePath
        });
      }

      // Insert order into Supabase database

      const { data, error } = await supabase
        .from('orders')
        .insert([{
          order_token: orderToken,
          customer_name: customerName,
          mobile,
          status: 'Pending',
          documents: savedDocuments
        }])
        .select()
        .single();

      if (error) {
        console.error('SUPABASE DATABASE ERROR:', error);
        throw error;
      }

      console.log('ORDER CREATED SUCCESSFULLY:', orderToken);

      return res.status(201).json({
        success: true,
        message: 'Order placed successfully!',
        order: formatOrder(data)
      });

    } catch (error) {
      console.error('CREATE ORDER ERROR:', {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint
      });

      // Remove uploaded PDFs if order creation fails

      if (uploadedPaths.length > 0) {
        try {
          const { error: cleanupError } = await supabase.storage
            .from('customer-documents')
            .remove(uploadedPaths);

          if (cleanupError) {
            console.error('STORAGE CLEANUP ERROR:', cleanupError);
          }

        } catch (cleanupError) {
          console.error('STORAGE CLEANUP FAILED:', cleanupError);
        }
      }

      return res.status(500).json({
        success: false,
        message: 'Unable to place order. Please try again.'
      });
    }
  }
);

// ==========================================
// ADMIN: GET ALL ORDERS
// ==========================================

router.get('/', verifyAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return res.json({
      success: true,
      orders: data.map(formatOrder)
    });

  } catch (error) {
    console.error('FETCH ORDERS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch orders.'
    });
  }
});

// ==========================================
// ADMIN: UPDATE ORDER STATUS
// ==========================================

router.patch('/:orderToken/status', verifyAdmin, async (req, res) => {
  try {
    const { orderToken } = req.params;
    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status.'
      });
    }

    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('order_token', orderToken)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({
          success: false,
          message: 'Order not found.'
        });
      }

      throw error;
    }

    return res.json({
      success: true,
      message: 'Order status updated successfully.',
      order: formatOrder(data)
    });

  } catch (error) {
    console.error('UPDATE STATUS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to update order status.'
    });
  }
});

// ==========================================
// ADMIN: DOWNLOAD PDF
// ==========================================

router.get(
  '/:orderToken/documents/:documentIndex/download',
  verifyAdmin,
  async (req, res) => {
    try {
      const { orderToken, documentIndex } = req.params;
      const index = Number(documentIndex);

      if (!Number.isInteger(index) || index < 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid document index.'
        });
      }

      const { data: order, error } = await supabase
        .from('orders')
        .select('documents')
        .eq('order_token', orderToken)
        .single();

      if (error || !order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found.'
        });
      }

      const documents = Array.isArray(order.documents)
        ? order.documents
        : [];

      const document = documents[index];

      if (!document || !document.storagePath) {
        return res.status(404).json({
          success: false,
          message: 'PDF document not found.'
        });
      }

      const { data, error: urlError } = await supabase.storage
        .from('customer-documents')
        .createSignedUrl(document.storagePath, 60);

      if (urlError) {
        throw urlError;
      }

      return res.json({
        success: true,
        downloadUrl: data.signedUrl
      });

    } catch (error) {
      console.error('PDF DOWNLOAD ERROR:', error);

      return res.status(500).json({
        success: false,
        message: 'Unable to generate PDF download link.'
      });
    }
  }
);

module.exports = router;
