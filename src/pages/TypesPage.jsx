import { Link } from 'react-router-dom';
import { types } from '../data/types';

const TypesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">16种MBTI类型</h1>
        <p className="text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          了解每种MBTI类型的特点、优势、劣势和职业建议
        </p>

        {/* 类型卡片网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {Object.entries(types).map(([type, data]) => (
            <Link 
              key={type} 
              to={`/type/${type}`} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 py-6 px-6">
                <h2 className="text-2xl font-bold text-white mb-1">{type}</h2>
                <p className="text-purple-100 font-medium">{data.name}</p>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 line-clamp-3">{data.description}</p>
                <div className="flex flex-wrap gap-2">
                  {data.careers.slice(0, 3).map((career, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">
                      {career}
                    </span>
                  ))}
                  {data.careers.length > 3 && (
                    <span className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">
                      +{data.careers.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA区域 */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">想知道你属于哪种类型吗？</p>
          <Link 
            to="/test" 
            className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            开始测试
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TypesPage;