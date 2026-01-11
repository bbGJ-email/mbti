import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          MBTI测试
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-purple-200 transition-colors">
            首页
          </Link>
          <Link to="/test" className="hover:text-purple-200 transition-colors">
            开始测试
          </Link>
          <Link to="/types" className="hover:text-purple-200 transition-colors">
            类型详解
          </Link>
        </nav>
        <div className="md:hidden">
          {/* 移动端菜单按钮 */}
          <button className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;