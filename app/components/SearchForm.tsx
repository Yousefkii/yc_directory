import React from 'react'

const SearchForm = () => {
    const query = '';
  return (
    <form action='/' className='search-form'>
 <input name='query' defaultValue={query} placeholder='Search Startups' className=' search-input text-black w-full h-[76px] focus:outline-none focus:ring-0 focus:border-none' />

<button className='flex gap-2'>

</button>

    </form>
  )
}

export default SearchForm