import { useState, FormEvent, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-8">お問い合わせ</h1>
            <p className="text-gray-600 text-lg mb-12">
              製品に関するご質問、お見積り、サンプルのご依頼など、お気軽にお問い合わせください。
              日本支社の担当者が24時間以内（営業日）に回答いたします。
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">所在地</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {COMPANY_INFO.japanOffice.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Phone className="text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">お電話</h3>
                  <p className="text-gray-600 leading-relaxed font-mono font-medium">
                    {COMPANY_INFO.japanOffice.phone}
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Mail className="text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">メール</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {COMPANY_INFO.japanOffice.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-16 h-64 bg-gray-200 rounded-3xl overflow-hidden relative border border-gray-300">
              <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-medium">
                [ Google Maps Placeholder ]
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-10 shadow-xl shadow-blue-900/5 border border-gray-100">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">送信が完了しました</h2>
                <p className="text-gray-600">
                  お問い合わせありがとうございます。<br />
                  担当者より折り返しご連絡差し上げます。
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-brand-blue font-semibold underline"
                >
                  新しいフォームを送る
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">お名前 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="田中 太郎"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">メールアドレス <span className="text-red-500">*</span></label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@co.jp"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">貴社名</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="株式会社成友"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">お問い合わせ内容 <span className="text-red-500">*</span></label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="製品の詳細、お見積依頼などをご入力下さい。"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-blue text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-opacity-90 active:scale-[0.98] transition-all"
                >
                  <Send size={18} />
                  送信する
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
