import { useLocation, Link } from 'react-router-dom';
import { types } from '../data/types';

const ResultPage = () => {
  const location = useLocation();
  const { type } = location.state || { type: 'ISTJ' }; // 默认类型，防止直接访问页面
  const typeData = types[type];

  if (!typeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">无效的测试结果</h2>
          <p className="text-gray-600 mb-8">请先完成测试</p>
          <Link 
            to="/test" 
            className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            开始测试
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        {/* 结果卡片 */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* 头部 */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-12 px-8">
            <h1 className="text-4xl font-bold mb-2">{type}</h1>
            <h2 className="text-2xl font-semibold mb-4">{typeData.name}</h2>
            <p className="text-purple-100">{typeData.fullName}</p>
          </div>

          {/* 内容 */}
          <div className="p-8">
            {/* 描述 */}
            <section className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">类型描述</h3>
              <p className="text-gray-600 leading-relaxed">{typeData.description}</p>
            </section>

            {/* 特点 */}
            <section className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">主要特点</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {typeData.traits.map((trait, index) => (
                  <div key={index} className="bg-purple-50 rounded-lg p-4 flex items-start">
                    <div className="text-purple-600 mr-3 mt-1">•</div>
                    <p className="text-gray-600">{trait}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 职业建议 */}
            <section className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">职业建议</h3>
              <div className="flex flex-wrap gap-3">
                {typeData.careers.map((career, index) => (
                  <span key={index} className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium">
                    {career}
                  </span>
                ))}
              </div>
            </section>

            {/* 优势和劣势 */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">优势</h3>
                <p className="text-gray-600 bg-green-50 p-4 rounded-lg">{typeData.strengths}</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">劣势</h3>
                <p className="text-gray-600 bg-red-50 p-4 rounded-lg">{typeData.weaknesses}</p>
              </div>
            </section>

            {/* 操作按钮 */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/test" 
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-center"
              >
                重新测试
              </Link>
              <Link 
                to="/types" 
                className="bg-white text-purple-600 border-2 border-purple-600 font-semibold py-3 px-8 rounded-full shadow hover:shadow-lg transform hover:scale-105 transition-all text-center"
              >
                查看所有类型
              </Link>
            </div>
          </div>
        </div>

        {/* 其他类型推荐 */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">了解其他MBTI类型</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.keys(types).map((otherType) => (
              <Link 
                key={otherType} 
                to={`/type/${otherType}`} 
                className={`py-3 px-4 rounded-lg font-medium text-center transition-all duration-300 ${otherType === type 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg transform scale-105' 
                  : 'bg-white text-gray-700 hover:bg-purple-50 shadow'}`}
              >
                {otherType}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;