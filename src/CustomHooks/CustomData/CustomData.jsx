import React, { createContext, useContext } from "react";
import { useState } from "react";
import { addReadNewsHandler, matchedNews, multiNewsHandler, removeAllHandler, removeItemHandler } from './../../utilities/customDataHandlers/customDataHandlers';


const CustomDataManagement = createContext();
export const useCustomData = () => useContext(CustomDataManagement);

const CustomData = ({ children }) => {
  const [bookmark, setBookmark] = useState([]);
  const [read, setRead] = useState([]);
  const [share, setShare] = useState([]);
  console.log(bookmark.length)

  // ** matched news handler

  const matchedBookmarkHandler =( news)=>{
    return matchedNews(bookmark, news)
  }

// ** bookmark handler
  const bookmarkHandler = (news)=>{

      return addReadNewsHandler(
        bookmark, 
        news, 
        setBookmark
      );
      
  }
  // ** reading handler 
  const readingHandler = (news)=>
    multiNewsHandler(read, news, setRead);

  // ** share handler 

  const  shareHandler= news=>
    multiNewsHandler(share, news, setShare);

  // ** remove handler

  const removeDataHandler = (currentData, news, setData)=>{
     removeItemHandler(currentData, news, setData)
  }

  // ** remove all handler 

  const removeAllDataHandler = (setData)=>{
    removeAllHandler(setData)
  }

  
  const value ={
    matchedBookmarkHandler,
    removeAllDataHandler,
    removeDataHandler,
    bookmarkHandler,
    readingHandler,
    shareHandler,
    setBookmark,
    setRead,
    setShare,
    bookmark,
    read,
    share
  };
  return (
    <CustomDataManagement.Provider value={value}>
      {children}
    </CustomDataManagement.Provider>
  );
};

export default CustomData;
