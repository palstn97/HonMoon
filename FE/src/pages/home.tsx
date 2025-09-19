import { useAuth } from '../contexts/AuthContext';
import { Heart, Calendar, Gift } from 'lucide-react';

export default function Home() {
  const { isLoggedIn, user } = useAuth();

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              안녕하세요, {user.name}님! 💕
            </h1>
            <p className="text-xl text-gray-600">
              완벽한 결혼준비를 시작해보세요
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  여정 시작하기
                </h3>
                <p className="text-gray-600 mb-4">
                  웨딩 플래닝을 시작하고 일정을 관리하세요
                </p>
                <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 rounded-lg hover:from-pink-600 hover:to-rose-600 transition-colors">
                  시작하기
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  웨딩 플래너
                </h3>
                <p className="text-gray-600 mb-4">
                  체크리스트와 일정을 한눈에 관리하세요
                </p>
                <button className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-colors">
                  플래너 보기
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  예산 관리
                </h3>
                <p className="text-gray-600 mb-4">
                  웨딩 예산을 계획하고 추적하세요
                </p>
                <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-colors">
                  예산 보기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            혼문에 오신 것을 환영합니다 💕
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            완벽한 결혼준비를 위한 당신의 웨딩 플래너
          </p>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            혼문과 함께하는 완벽한 결혼준비
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                체계적인 일정 관리
              </h3>
              <p className="text-gray-600">
                결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                맞춤형 체크리스트
              </h3>
              <p className="text-gray-600">
                개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                스마트 예산 관리
              </h3>
              <p className="text-gray-600">
                웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
