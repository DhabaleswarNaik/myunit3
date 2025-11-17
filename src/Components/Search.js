import React from "react";
import { useSearchParams } from "react-router-dom";

export default function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.getAll("q");//get result for all q value in the url , get() will get only first value
    const addItems=()=> {
        //function to add items to search params
    setSearchParams({
        q: "laptop",
    })
    }
     const addItems1=()=> {
        //function to add items to search params
    setSearchParams({
        q: "KIWI",
    })
    }
    return (
        <>
            <h1>Search Page</h1>
            <h4>Showing results for: <strong>{query.join(", ")}</strong></h4>
            <button onClick={addItems}>Add Items</button><br/>
            <button onClick={addItems1}>Add Fruits</button>
        </>
    );
}