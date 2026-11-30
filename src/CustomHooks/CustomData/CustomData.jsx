import React, { createContext, useContext } from "react";
import { useState } from "react";
import { addReadNewsHandler, matchedNews, multiNewsHandler, removeItemHandler } from './../../utilities/customDataHandlers/customDataHandlers';


const CustomDataManagement = createContext();
export const useCustomData = () => useContext(CustomDataManagement);

const CustomData = ({ children }) => {
  const [bookmark, setBookmark] = useState([]);
  const [read, setRead] = useState([]);
  const [share, setShare] = useState([]);


// ** match data handler
  const matchedBookmarkHandler = (news)=>{
    matchedNews(bookmark, news)
    return true;
  }
// ** bookmark handler
  const bookmarkHandler = (news)=>{

      addReadNewsHandler(
        bookmark, 
        news, 
        setBookmark
      )
      return true;
  }
  // ** reading handler 
  const readingHandler = (news)=>
    multiNewsHandler(read, news, setRead);

  // ** share handler 

  const shareHandler = news=>
    multiNewsHandler(share, news, setShare);

  // ** remove handler

  const removeDataHandler = (currentData, news, setData)=>{
    return removeItemHandler(currentData, news, setData)
  }

  
  const value ={
    matchedBookmarkHandler,
    removeDataHandler,
    bookmarkHandler,
    readingHandler,
    shareHandler,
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
