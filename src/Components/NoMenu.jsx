import React from 'react';

function NoMenu(props) {
  return (
    <div className='w-full h-140 lg:h-100 bg-transparent flex justify-center items-center'>
        {/* Main title with better styling */}

        <h2 className='text-2xl md:text-4xl font-bold text-[var(--color-four)] [text-shadow:1px_1px_2px_black,0_0_10px_var(--color-six)]'>
            {props.message}
        </h2>
    </div>
  );
}

export default NoMenu;