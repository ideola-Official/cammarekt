import { ChevronRight, Settings, Heart, MessageCircle, FileText, Briefcase, Bell, HelpCircle, LogOut } from 'lucide-react';

export default function MyPage() {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl">내 정보</h1>
          <button>
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Section */}
        <div className="bg-white p-6 mb-2">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <h2 className="text-xl mb-1">김한남</h2>
              <p className="text-sm text-gray-600">한남대학교</p>
              <p className="text-xs text-gray-500 mt-1">student@hannam.ac.kr</p>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <div className="flex-1 text-center">
              <div className="text-orange-500">36.5°C</div>
              <div className="text-xs text-gray-500 mt-1">매너온도</div>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="flex-1 text-center">
              <div className="text-orange-500">⭐ 4.8</div>
              <div className="text-xs text-gray-500 mt-1">평점</div>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="flex-1 text-center">
              <div>12건</div>
              <div className="text-xs text-gray-500 mt-1">거래완료</div>
            </div>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="bg-white p-4 mb-2">
          <h3 className="mb-3">나의 활동</h3>
          <div className="grid grid-cols-4 gap-2">
            <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <Heart className="w-5 h-5 text-gray-600" />
              <span className="text-xs text-gray-600">관심목록</span>
              <span className="text-xs text-orange-500">8</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <MessageCircle className="w-5 h-5 text-gray-600" />
              <span className="text-xs text-gray-600">채팅</span>
              <span className="text-xs text-orange-500">3</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <FileText className="w-5 h-5 text-gray-600" />
              <span className="text-xs text-gray-600">내 게시글</span>
              <span className="text-xs text-orange-500">15</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <Briefcase className="w-5 h-5 text-gray-600" />
              <span className="text-xs text-gray-600">프로젝트</span>
              <span className="text-xs text-orange-500">5</span>
            </button>
          </div>
        </div>

        {/* Trading History */}
        <div className="bg-white p-4 mb-2">
          <h3 className="mb-3">거래 내역</h3>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
            <span className="text-sm">판매 내역</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
            <span className="text-sm">구매 내역</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">공동구매 참여</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Project History */}
        <div className="bg-white p-4 mb-2">
          <h3 className="mb-3">외주 프로젝트</h3>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
            <span className="text-sm">등록한 프로젝트</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-500">2건</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
            <span className="text-sm">제안한 프로젝트</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-500">5건</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">완료한 프로젝트</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-500">12건</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* Reviews */}
        <div className="bg-white p-4 mb-2">
          <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">받은 후기</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-500">24개</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* Settings */}
        <div className="bg-white p-4 mb-2">
          <h3 className="mb-3">설정</h3>
          <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="text-sm">알림 설정</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              <span className="text-sm">고객센터</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-600" />
              <span className="text-sm">이용약관</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Logout */}
        <div className="bg-white p-4 mb-6">
          <button className="w-full flex items-center justify-center gap-2 p-3 text-red-500 hover:bg-red-50 rounded-lg">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">로그아웃</span>
          </button>
        </div>

        {/* App Info */}
        <div className="p-4 text-center text-xs text-gray-500">
          <p>캠마켓 v1.0.0</p>
          <p className="mt-1">대학생 전용 종합 플랫폼</p>
        </div>
      </div>
    </div>
  );
}
