import { useState } from 'react';
import { Search, Bell, MapPin, ChevronDown, Plus, List } from 'lucide-react';
import ResaleDetail from './ResaleDetail';
import ResaleWrite from './ResaleWrite';

type ViewMode = 'home' | 'detail' | 'write';

interface Product {
  id: number;
  title: string;
  price: string;
  location: string;
  time: string;
  image: string;
  likes: number;
  chats: number;
  type: 'resale' | 'group';
  groupInfo?: {
    current: number;
    target: number;
  };
}

const mockProducts: Product[] = [
  {
    id: 1,
    title: '아이패드 프로 11인치 3세대 팝니다',
    price: '550,000원',
    location: '한남대 본캠퍼스',
    time: '5분 전',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    likes: 12,
    chats: 3,
    type: 'resale'
  },
  {
    id: 2,
    title: '[공동구매] 스타벅스 텀블러 5개 구합니다',
    price: '15,000원',
    location: '한남대 본캠퍼스',
    time: '23분 전',
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400',
    likes: 8,
    chats: 7,
    type: 'group',
    groupInfo: { current: 3, target: 5 }
  },
  {
    id: 3,
    title: '맥북 에어 M1 실버 판매합니다',
    price: '800,000원',
    location: '한남대 본캠퍼스',
    time: '1시간 전',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    likes: 24,
    chats: 11,
    type: 'resale'
  },
  {
    id: 4,
    title: '[공동구매] 에어팟 프로 2세대 같이 구매해요',
    price: '280,000원',
    location: '한남대 본캠퍼스',
    time: '2시간 전',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
    likes: 15,
    chats: 9,
    type: 'group',
    groupInfo: { current: 2, target: 4 }
  },
  {
    id: 5,
    title: '전공책 판매 (경영학원론)',
    price: '12,000원',
    location: '한남대 본캠퍼스',
    time: '3시간 전',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
    likes: 5,
    chats: 2,
    type: 'resale'
  },
  {
    id: 6,
    title: '무선 키보드 마우스 세트',
    price: '35,000원',
    location: '한남대 본캠퍼스',
    time: '5시간 전',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    likes: 7,
    chats: 4,
    type: 'resale'
  }
];

export default function ResaleHome() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'resale' | 'group'>('all');

  const filteredProducts = mockProducts.filter(p => 
    filterType === 'all' ? true : p.type === filterType
  );

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setViewMode('detail');
  };

  if (viewMode === 'detail' && selectedProduct) {
    return <ResaleDetail product={selectedProduct} onBack={() => setViewMode('home')} />;
  }

  if (viewMode === 'write') {
    return <ResaleWrite onBack={() => setViewMode('home')} />;
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <button className="flex items-center gap-1">
            <MapPin className="w-5 h-5" />
            <span>한남대 본캠퍼스</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-4">
            <button>
              <List className="w-6 h-6" />
            </button>
            <button>
              <Search className="w-6 h-6" />
            </button>
            <button className="relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-1.5 rounded-full whitespace-nowrap ${
              filterType === 'all' 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            전체
          </button>
          <button
            onClick={() => setFilterType('resale')}
            className={`px-4 py-1.5 rounded-full whitespace-nowrap ${
              filterType === 'resale' 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            리셀
          </button>
          <button
            onClick={() => setFilterType('group')}
            className={`px-4 py-1.5 rounded-full whitespace-nowrap ${
              filterType === 'group' 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            공동구매
          </button>
        </div>
      </header>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="flex gap-3 p-4 border-b border-gray-100 active:bg-gray-50"
          >
            <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.type === 'group' && (
                <div className="absolute top-1 left-1 bg-orange-500 text-white text-xs px-2 py-0.5 rounded">
                  공구
                </div>
              )}
            </div>
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                <h3 className="text-sm mb-1 line-clamp-2">{product.title}</h3>
                <p className="text-gray-900 mb-1">{product.price}</p>
                {product.type === 'group' && product.groupInfo && (
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-500"
                        style={{
                          width: `${(product.groupInfo.current / product.groupInfo.target) * 100}%`
                        }}
                      />
                    </div>
                    <span className="text-xs text-orange-500">
                      {product.groupInfo.current}/{product.groupInfo.target}명
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {product.location} · {product.time}
                </span>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>관심 {product.likes}</span>
                  <span>채팅 {product.chats}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Write Button */}
      <button
        onClick={() => setViewMode('write')}
        className="fixed bottom-20 right-4 w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
