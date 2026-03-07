import React from 'react';

const NewsCard = ({ title, description, category, date }) => {
    return (
        <div className='bg-[#1e1e1e] rounded-2xl overflow-hidden flex hover:bg-[#2a2a2a] transition-all duration-200 cursor-pointer'>
            <div className='p-4 flex flex-col justify-between'>
                <div>
                    <span className='text-xs text-blue-500 uppercase tracking-widest'>{category}</span>
                    <h2 className='text-white font-bold text-base mt-1'>{title}</h2>
                    <p className='text-white/50 text-sm mt-2 line-clamp-2'>{description}</p>
                </div>
                <p className='text-white/30 text-xs'>{date}</p>
            </div>
        </div>
    );
};

export default NewsCard;