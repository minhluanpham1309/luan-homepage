// ===== Cấu hình site =====
// Phần lớn nội dung được sửa qua trang /admin (lưu trong thư mục src/data).
export type Lang = 'en' | 'vi';

export const site = {
  title: 'Minh-Luan Pham (Phạm Minh Luân)',
  /** Tiêu đề tab của trang chủ */
  homeTitle: 'Minh-Luan Pham (Phạm Minh Luân) – NLP Researcher, Lac Hong University',
  description:
    'Minh-Luan Pham (Phạm Minh Luân) – NLP researcher at Lac Hong University working on Vietnamese natural language processing: sentiment analysis, aspect-based sentiment analysis, sarcasm detection, RAG and knowledge graphs.',
  author: 'Minh-Luan Pham',
  sameAs: ['https://github.com/minhluanpham1309'],
  locale: 'en_US',
  /** Ngôn ngữ mặc định: en hoặc vi */
  defaultLang: 'en' as Lang,
  /** Mã xác minh Google Search Console (chỉ phần content="...") */
  googleVerification: 'HC59FbUrRUUlO6pK_zO3RyvRx3UkhuSYQxC-Umo-WxI',
  googleTagId: 'GTM-PX9S2MKB',
};
