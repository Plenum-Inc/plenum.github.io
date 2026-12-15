export type Language = 'ja' | 'en';

export const translations = {
  ja: {
    title: '株式会社Plenum',
    home: 'Plenum ホーム',
    language: '表示言語',
    sections: { products: 'プロダクト', team: 'チーム', contact: 'お問い合わせ' },
    contact: {
      name: '氏名', company: '会社名', email: 'ご連絡先', message: 'お問い合わせ内容',
      submit: '送信', sending: '送信中…', submitted: '送信済み',
      waiting: '送信結果を確認中…',
      unknown: '送信結果を確認できませんでした。すでに届いている可能性があります。再送はお控えください。お急ぎの場合は contact@plenum.co.jp までご連絡ください。',
      note: '通常、3営業日以内にご返信いたします。',
      invalid: '空白以外の文字を入力してください。',
      error: '送信できませんでした。再度お試しいただくか、contact@plenum.co.jp までご連絡ください。',
    },
    productDescription: '海外旅行先で立ち寄った店舗の商品が\nいつでもどこからでも買えるようになる\nあなた専用オンラインショップ',
  },
  en: {
    title: 'Plenum Inc.',
    home: 'Plenum home',
    language: 'Display language',
    sections: { products: 'Our Products', team: 'Our Team', contact: 'Contact Us' },
    contact: {
      name: 'Name', company: 'Company', email: 'Email', message: 'Message',
      submit: 'Submit', sending: 'Submitting…', submitted: 'Submitted',
      waiting: 'Waiting for confirmation…',
      unknown: 'We couldn’t confirm your submission. Your message may have reached us. Please avoid resending it. For urgent inquiries, email contact@plenum.co.jp.',
      note: 'We will get back to you within 3 business days.',
      invalid: 'Please enter more than just spaces.',
      error: 'We could not send your message. Please try again or email contact@plenum.co.jp.',
    },
    productDescription: 'Your very own online store:\nUnlock your favorite Japan finds\nto shop from home',
  },
};
