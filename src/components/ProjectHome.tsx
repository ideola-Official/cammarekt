import { useState } from 'react';
import { Search, Bell, ChevronRight, Briefcase, Palette, TrendingUp, Code, Video, FileText, Languages } from 'lucide-react';
import ProjectList from './ProjectList';
import ProjectDetail from './ProjectDetail';
import ProjectWrite from './ProjectWrite';

type ViewMode = 'home' | 'list' | 'detail' | 'write';
type CategoryType = 'design' | 'marketing' | 'it' | 'video' | 'writing' | 'translation';

const categories = [
  { id: 'design' as CategoryType, name: '디자인', icon: Palette, color: 'bg-purple-100 text-purple-600' },
  { id: 'marketing' as CategoryType, name: '마케팅', icon: TrendingUp, color: 'bg-blue-100 text-blue-600' },
  { id: 'it' as CategoryType, name: 'IT·프로그래밍', icon: Code, color: 'bg-green-100 text-green-600' },
  { id: 'video' as CategoryType, name: '영상·사진·음향', icon: Video, color: 'bg-red-100 text-red-600' },
  { id: 'writing' as CategoryType, name: '문서·글쓰기', icon: FileText, color: 'bg-yellow-100 text-yellow-600' },
  { id: 'translation' as CategoryType, name: '번역·통역', icon: Languages, color: 'bg-pink-100 text-pink-600' }
];

export default function ProjectHome() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleCategoryClick = (categoryId: CategoryType) => {
    setSelectedCategory(categoryId);
    setViewMode('list');
  };

  const handleProjectClick = (projectId: number) => {
    setSelectedProjectId(projectId);
    setViewMode('detail');
  };

  if (viewMode === 'list' && selectedCategory) {
    return (
      <ProjectList
        category={selectedCategory}
        onBack={() => setViewMode('home')}
        onProjectClick={handleProjectClick}
      />
    );
  }

  if (viewMode === 'detail' && selectedProjectId) {
    return (
      <ProjectDetail
        projectId={selectedProjectId}
        onBack={() => setViewMode('list')}
      />
    );
  }

  if (viewMode === 'write') {
    return <ProjectWrite onBack={() => setViewMode('home')} />;
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl">외주 프로젝트</h1>
            <button className="relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="어떤 외주를 찾으시나요?"
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg"
            />
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Banner */}
        <div className="p-4">
          <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-6 text-white">
            <h2 className="text-xl mb-2">대학생 외주 플랫폼</h2>
            <p className="text-sm opacity-90">재능을 공유하고 프로젝트를 찾아보세요</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setViewMode('write')}
              className="p-4 border border-orange-500 text-orange-500 rounded-lg flex items-center justify-center gap-2"
            >
              <Briefcase className="w-5 h-5" />
              <span>외주 등록하기</span>
            </button>
            <button
              onClick={() => setViewMode('write')}
              className="p-4 bg-orange-500 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <Palette className="w-5 h-5" />
              <span>작업자 등록하기</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h3>카테고리</h3>
            <button className="text-sm text-gray-500 flex items-center gap-1">
              전체보기
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
                >
                  <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs text-center">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h3>추천 프로젝트</h3>
            <button className="text-sm text-gray-500 flex items-center gap-1">
              더보기
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                onClick={() => handleProjectClick(i)}
                className="border border-gray-200 rounded-lg p-4 active:bg-gray-50"
              >
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-600 rounded">디자인</span>
                  <span className="text-xs text-gray-500">5시간 전</span>
                </div>
                <h4 className="mb-2">로고 디자인 작업 의뢰합니다</h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  창업 동아리 로고 디자인을 부탁드립니다. 심플하고 모던한 느낌으로 제작해주세요.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-orange-500">50,000원 ~</span>
                  <span className="text-sm text-gray-500">제안 3</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Workers */}
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h3>인기 작업자</h3>
            <button className="text-sm text-gray-500 flex items-center gap-1">
              더보기
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[1, 2].map((i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <div className="text-sm">김디자인</div>
                    <div className="text-xs text-gray-500">디자인</div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                  UI/UX 디자인 전문가입니다
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-orange-500">⭐ 4.9</span>
                  <span className="text-gray-500">완료 24건</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
