import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';

const Test = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // 从localStorage加载进度
  useEffect(() => {
    const savedAnswers = localStorage.getItem('mbtiAnswers');
    const savedQuestionIndex = localStorage.getItem('mbtiCurrentQuestion');
    
    if (savedAnswers && savedQuestionIndex) {
      setAnswers(JSON.parse(savedAnswers));
      setCurrentQuestionIndex(parseInt(savedQuestionIndex));
    }
    
    setIsLoading(false);
  }, []);

  // 保存进度到localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('mbtiAnswers', JSON.stringify(answers));
      localStorage.setItem('mbtiCurrentQuestion', currentQuestionIndex.toString());
    }
  }, [answers, currentQuestionIndex, isLoading]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);

  const handleAnswer = (value) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateResult = () => {
    // 计算每个维度的得分
    const scores = {
      E: 0,
      I: 0,
      S: 0,
      N: 0,
      T: 0,
      F: 0,
      J: 0,
      P: 0
    };

    // 统计得分
    Object.entries(answers).forEach(([questionId, answer]) => {
      scores[answer]++;
    });

    // 确定MBTI类型
    const type = 
      (scores.E > scores.I ? 'E' : 'I') +
      (scores.S > scores.N ? 'S' : 'N') +
      (scores.T > scores.F ? 'T' : 'F') +
      (scores.J > scores.P ? 'J' : 'P');

    // 清除localStorage中的测试数据
    localStorage.removeItem('mbtiAnswers');
    localStorage.removeItem('mbtiCurrentQuestion');

    // 跳转到结果页面
    navigate('/result', { state: { type } });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-2xl text-purple-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          {/* 进度条 */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                问题 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <span className="text-sm font-medium text-purple-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-gradient-to-r from-purple-600 to-pink-500 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* 题目 */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {currentQuestion.text}
            </h2>
            
            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className={`py-4 px-6 rounded-xl text-left transition-all duration-300 ${answers[currentQuestion.id] === option.value
                    ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <div className="text-lg font-medium">{option.text}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 导航按钮 */}
          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 px-8 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一题
            </button>
            
            {currentQuestionIndex === questions.length - 1 ? (
              <button
                onClick={calculateResult}
                disabled={!answers[currentQuestion.id]}
                className="bg-gradient-to-r from-purple-600 to-pink-500 hover:shadow-xl transform hover:scale-105 text-white font-medium py-3 px-10 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                查看结果
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!answers[currentQuestion.id]}
                className="bg-gradient-to-r from-purple-600 to-pink-500 hover:shadow-xl transform hover:scale-105 text-white font-medium py-3 px-10 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一题
              </button>
            )}
          </div>

          {/* 提示信息 */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>测试进度会自动保存，您可以随时中断并继续</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Test;