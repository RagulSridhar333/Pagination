import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [loader, setLoader] = useState(true);
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [PageCapacity] = useState(10);
  const [currData, setCurrData] = useState([]);

useEffect(() => {
  const timer = setTimeout(() => {
    const fetchdata = async () => {
      try {
        const fetcheddata = await fetch("https://jsonplaceholder.typicode.com/posts");
        const reponse = await fetcheddata.json();
        setData(reponse);
        setLoader(false);
      } catch (err) {
        console.log("error occurred while fetching data");
        setLoader(false);
      }
    };

    fetchdata();
  }, 3000); // 3-second delay

  return () => clearTimeout(timer); // cleanup
}, []);


  useEffect(() => {
    const lastIndex = currentPage * PageCapacity;
    const firstIndex = lastIndex - PageCapacity;
    const newData = data.slice(firstIndex, lastIndex);
    setCurrData(newData);
  }, [currentPage, data])





  const totalpage = Math.ceil(data.length / PageCapacity);


  return (
    <>
      <div className='container'>
        <div className='title'>
          <h1>Pagination</h1>
        </div>

        {
          loader == true ?
            (<div className="loader">
              <div className="spinner"></div>
            </div>)
            :
            (
              <>
               <div className="content">
                {
                  currData.map((curr) => {
                    return <li key={curr.id}>{curr.title}</li>;
                  })
                }
              </div>
                 <div className="pagination">
          <button onClick={()=>setCurrentPage(1)} >First</button>
          <button disabled = {currentPage == 1 }onClick={()=> setCurrentPage((prev)=>prev-1)}>Prev</button>
          {new Array(totalpage).fill(0).map((_, index) => (
            <button
              key={index+1}
              onClick={() => setCurrentPage(index + 1)}
              className={currentPage === index + 1 ? "active" : ""}
            >
              {index + 1}
            </button>
          ))}
           <button disabled = {currentPage == totalpage }onClick={()=> setCurrentPage((prev)=>prev+1)}>Next</button>
            <button onClick={()=>setCurrentPage(totalpage)}>Last</button>
        </div>
              </>
             
              

            )
        }
  
      </div>
    </>
  )
}

export default App
