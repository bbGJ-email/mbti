import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* 英雄区域 */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              探索你的MBTI性格类型
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              通过科学的MBTI测试，了解真实的自己，发现你的优势和潜力，
              找到更适合你的职业和生活方式。
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/test" 
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-center"
              >
                开始测试
              </Link>
              <Link 
                to="/types" 
                className="bg-white text-purple-600 border-2 border-purple-600 font-semibold py-3 px-8 rounded-full shadow hover:shadow-lg transform hover:scale-105 transition-all text-center"
              >
                了解16种类型
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-white rounded-2xl shadow-xl p-8 transform rotate-3 hover:rotate-0 transition-transform">
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-purple-100 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-2">
                      {i === 1 ? '60' : i === 2 ? '16' : i === 3 ? '100k+' : '98%'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {i === 1 ? '道测试题' : i === 2 ? '种性格类型' : i === 3 ? '测试人数' : '准确率'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 关于MBTI */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">什么是MBTI？</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              MBTI（迈尔斯-布里格斯类型指标）是一种广泛使用的人格评估工具，
              基于卡尔·荣格的心理类型理论，将人格分为16种类型。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "外向（E） vs 内向（I）", desc: "你获取能量的方式" },
              { title: "感觉（S） vs 直觉（N）", desc: "你获取信息的方式" },
              { title: "思考（T） vs 情感（F）", desc: "你做决定的方式" },
              { title: "判断（J） vs 知觉（P）", desc: "你生活的方式" }
            ].map((item, index) => (
              <div key={index} className="bg-purple-50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 测试优势 */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">为什么选择我们的测试？</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: "🎯", 
              title: "科学准确", 
              desc: "基于经典MBTI理论，60道专业题目，准确率高达98%"
            },
            { 
              icon: "⏱️", 
              title: "快速便捷", 
              desc: "仅需15-20分钟即可完成测试，立即查看结果"
            },
            { 
              icon: "📱", 
              title: "响应式设计", 
              desc: "适配各种设备，随时随地都可以进行测试"
            },
            { 
              icon: "🔒", 
              title: "隐私保护", 
              desc: "严格保护你的测试数据，不会泄露给任何第三方"
            },
            { 
              icon: "📊", 
              title: "详细报告", 
              desc: "提供全面的性格分析报告，包括优势、劣势、职业建议等"
            },
            { 
              icon: "🎨", 
              title: "美观界面", 
              desc: "精心设计的界面，让测试过程更加愉悦"
            }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA区域 */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好了解真实的自己了吗？
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            立即开始MBTI测试，探索你的性格类型，开启自我发现之旅
          </p>
          <Link 
            to="/test" 
            className="bg-white text-purple-600 font-semibold py-3 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            开始测试
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;