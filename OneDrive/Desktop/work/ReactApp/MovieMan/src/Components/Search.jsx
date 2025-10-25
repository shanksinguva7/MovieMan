import React from 'react'
const Search = ({search, setSearch})=>{
    return(
        <div className="search">
        <div>
            <img src="./search.svg" alt="search icon"/>
            <input
                type ="text"
                placeholder = "What're we watching today?"
                value={search}
                onChange={(event)=> setSearch(event.target.value)}/>
        </div>
        </div>
    )
}
export default Search;