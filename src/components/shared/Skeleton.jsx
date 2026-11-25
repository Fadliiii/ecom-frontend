import React from 'react';

const Skeleton = ({ count = 1 }) => {
  return (
    <div className="grid grid-cols-1 gap-4 w-full">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="border border-slate-500 rounded-xl p-5 bg-white shadow-sm animate-pulse flex flex-col justify-between space-y-4"
        >
          {/* Header:*/}
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 rounded-full bg-slate-500" />
              <div className="h-5 w-24 bg-slate-500 rounded-md" />
              <div className="h-4 w-12 bg-slate-500 rounded-full" />
            </div>
            <div className="h-4 w-10 bg-slate-500 rounded-md" />
          </div>

          {/* Body: */}
          <div className="space-y-2">
            <div className="h-4 w-36 bg-slate-500 rounded-md" />
            <div className="h-3 w-28 bg-slate-500 rounded-md" />
          </div>

          {/* Body:*/}
          <div className="space-y-1.5 pt-1">
            <div className="h-3 w-full bg-slate-500 rounded-md" />
            <div className="h-3 w-4/5 bg-slate-500 rounded-md" />
            <div className="h-3 w-1/3 bg-slate-500 rounded-md" />
          </div>

          {/* Footer: */}
          <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
            <div className="h-8 w-16 bg-slate-500 rounded-lg" />
            <div className="h-8 w-24 bg-slate-500 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skeleton;