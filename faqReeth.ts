import { Router } from 'express';
import { getFaqs } from '../services/faqService';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const faqs = await getFaqs();
    res.json(faqs);
  } catch (error) {
    console.error('Failed to fetch FAQs', error);
    res.status(500).json({ error: 'Failed to fetch FAQs' });
  }
});

export default router;
