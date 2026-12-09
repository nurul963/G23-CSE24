import React, { useEffect, useState } from 'react'
import { productCategory } from '../services/category.service'
import CategoryCard from './CategoryCard';

const Home = () => {
  const [categories, setCategories] = useState(null);
  const getCategory = async () => {
    try {
      const data = await productCategory();
      setCategories(data);
    } catch (error) {
      console.log(error); j
    }
  }
  useEffect(() => {
    if (!categories) {
      getCategory();
    }
  }, [])
  return (
    <>
      <div className="container">
        <div className="row mt-3">

          {
            categories &&
            categories.map((item,index) => (
              <div className="col-md-3 mx-3 mb-3" key={index}>
                <CategoryCard category={item}/>
              </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Home