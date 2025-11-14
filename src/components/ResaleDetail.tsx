import { ChevronLeft, Share2, MoreVertical, Heart, Home, MapPin, Clock, Eye } from 'lucide-react';
import { Button } from './ui/button';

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

interface ResaleDetailProps {
  product: Product;
  onBack: () => void;
}

export default function ResaleDetail({ product, onBack }: ResaleDetailProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-200">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4">
          <button>
            <Home className="w-6 h-6" />
          </button>
          <button>
            <Share2 className="w-6 h-6" />
          </button>
          <button>
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Image */}
        <div className="relative w-full aspect-square bg-gray-100">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {product.type === 'group' && (
            <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full">
              공동구매
            </div>
          )}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white text-sm px-3 py-1 rounded-full">
            1/3
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span>김한남</span>
                <span className="text-xs text-gray-500">한남대학교</span>
              </div>
              <span className="text-xs text-gray-500">{product.location}</span>
            </div>
            <div className="text-right text-xs text-gray-500">
              <div>매너온도</div>
              <div className="text-orange-500">36.5°C</div>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 border-b border-gray-200 border-b-8">
          <h1 className="text-xl mb-2">{product.title}</h1>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <span>{product.time}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              124
            </span>
          </div>

          {product.type === 'group' && product.groupInfo && (
            <div className="mb-4 p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">참여 인원</span>
                <span className="text-orange-500">
                  {product.groupInfo.current}/{product.groupInfo.target}명
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500"
                  style={{
                    width: `${(product.groupInfo.current / product.groupInfo.target) * 100}%`
                  }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2">
                목표 인원 달성 시 공동구매 진행됩니다
              </p>
            </div>
          )}

          <p className="text-gray-700 mb-4">
            {product.type === 'group' 
              ? '공동구매로 더 저렴하게 구매하실 수 있습니다. 관심있으신 분들은 채팅 주세요!'
              : '깨끗하게 사용했습니다. 직거래 가능하고, 택배거래도 가능합니다. 네고는 정중히 사양합니다.'}
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>채팅 {product.chats}</span>
            <span>•</span>
            <span>관심 {product.likes}</span>
            <span>•</span>
            <span>조회 124</span>
          </div>
        </div>

        {/* Related Products */}
        <div className="p-4">
          <h3 className="mb-3">이 판매자의 다른 상품</h3>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <button className="flex flex-col items-center">
            <Heart className="w-6 h-6" />
          </button>
          <div className="h-10 w-px bg-gray-200"></div>
          <div className="flex-1 flex items-center">
            <div>
              <div className="text-xs text-gray-500">가격</div>
              <div className="text-lg">{product.price}</div>
            </div>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 px-6">
            {product.type === 'group' ? '참여하기' : '채팅하기'}
          </Button>
        </div>
      </div>
    </div>
  );
}
