const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">MBTI测试</h3>
            <p className="text-gray-400">探索你的性格类型，了解真实的自己</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              关于我们
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              使用条款
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              联系我们
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>© {new Date().getFullYear()} MBTI测试. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;