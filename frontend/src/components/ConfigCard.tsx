import React from 'react';
import { Link } from 'react-router-dom';
import { Config } from '../types';
import { FileIcon, DownloadIcon, HeartIcon, EyeIcon, UserIcon } from 'lucide-react';

interface ConfigCardProps {
  config: Config;
  showAuthor?: boolean;
  showActions?: boolean;
  onLike?: (id: string) => void;
}

const ConfigCard: React.FC<ConfigCardProps> = ({ 
  config, 
  showAuthor = true, 
  showActions = true,
  onLike 
}) => {
  const handleLike = () => {
    onLike?.(config.id);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <Link to={`/configs/${config.id}`} className="block">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                {config.title}
              </h3>
            </Link>
            
            {config.description && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                {config.description}
              </p>
            )}
            
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                <FileIcon className="w-3 h-3 mr-1" />
                {config.fileType}
              </span>
              
              {config.category && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                  {config.category}
                </span>
              )}
              
              {config.complexityLevel && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                  难度: {config.complexityLevel}星
                </span>
              )}
            </div>
            
            {showAuthor && config.author && (
              <div className="mt-3 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <UserIcon className="w-4 h-4 mr-1" />
                <span>{config.author.displayName || config.author.username}</span>
              </div>
            )}
          </div>
          
          {showActions && (
            <div className="flex flex-col items-end space-y-2 ml-4">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-1 ${
                  config.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                }`}
              >
                <HeartIcon className={`w-5 h-5 ${config.isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm">{config.likesCount}</span>
              </button>
              
              <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500">
                <EyeIcon className="w-5 h-5" />
                <span className="text-sm">{config.viewsCount}</span>
              </button>
            </div>
          )}
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
            <span>下载: {config.downloadsCount}</span>
            <span>标签: {config.tags.length}</span>
          </div>
          
          <div className="flex space-x-2">
            <Link
              to={`/configs/${config.id}`}
              className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200"
            >
              详情
            </Link>
            
            <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-green-700 bg-green-100 hover:bg-green-200">
              <DownloadIcon className="w-4 h-4 mr-1" />
              下载
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigCard;