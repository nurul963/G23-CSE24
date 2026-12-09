import React from 'react'

const CategoryCard = ({category}) => {
  return (
    <div className="card shadow-md">
        <div className="card-header">
            <h2 className='text-center'>{category.name}</h2>
        </div>
        <div className="card-body">
            <img src={category.url} alt={category.slug} width={30} height={30} />
        </div>
        <div className="card-footer">
            <button className='btn btn-primary'>View</button>
        </div>
    </div>
  )
}

export default CategoryCard