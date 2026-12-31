import React from "react";
import demoImage from "../../../assets/defaultNews.jpg";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { Link } from "react-router";
import Rating from './../Rating/Rating';
import { MdRemoveRedEye } from "react-icons/md";
import { useCustomData } from "../../../CustomHooks/CustomData/CustomData";
import { toast } from "react-toastify";
import ProtectedAction from './../../ProtectedAction/ProtectedAction';

const Card = ({ data, styleClass }) => {
  ;
  const {bookmark, share ,bookmarkHandler,matchedBookmarkHandler, shareHandler } = useCustomData();
  const { title, thumbnail_url, author, details, rating, total_view, id } = data;
  const date = new Date(author.published_date);

  // ** checking matched data
  const isMatched = matchedBookmarkHandler(data)
  console.log({
  cardId: data.id,
  bookmarkIds: bookmark.map(item => item.id),
  isMatched
});

  // ** bookmark handler
  const bookmarkDataHandler =(e)=>{
    e.preventDefault();
    const bookmarkData = bookmarkHandler(data);
    if (bookmarkData ==='added') {
        toast.success('news added to bookmark list!',{
          position:'top-center'
        })
        return
    } else{
      toast.info('news removed from bookmark list!',{
        position:'top-center'
      })
      return;
    }
  }
  
  // ** share handler

  const shareDataHandler =(e)=>{
    e.preventDefault();
    const sharedData= shareHandler(data);
    const toastTile = title.split(' ').slice(0, 4).join(' ');
    const sharedNumber = (share.find(item=>item.id===id)?.quantity ?? 0)+1
    if (sharedData==='increased') {
      toast.success(`${toastTile}... shared ${sharedNumber} times!`,{
        position:'top-center'
      })
      return
    }
    else if(sharedData==='added'){
      toast.info(`${toastTile}... shared!`,{
        position:'top-center'
      })
      return
    } else {
      toast.error(`something went wrong!`,{
        position:'top-center'
      })
      return
    }
  }

  return (
    <div className={`w-full h-125  flex flex-col items-center justify-center shadow-2xl hover:shadow-2xs ${styleClass} `}>
      {/* card header */}
      <div className="w-full flex items-center justify-between glass-effect rounded-b-none">
        <div className="3xs:w-10/12 lg:w-7/12 flex items-center justify-start space-x-2 z-30">
          <div className="w-1/5 rounded-full overflow-hidden">
            <img
              src={author.img || demoImage}
              onError={(event) => (event.currentTarget.src = demoImage)}
              alt={title}
            />
          </div>
          <div className="6/12 3xs:text-xs lg:text-base">
            <p>{author.name}</p>
            <p>{date.toLocaleDateString("en-GB")}</p>
          </div>
        </div>
        <div className="3xs:w-2/12 lg:w-3/12 flex 3xs:flex-col lg:flex-row  3xs:items-start lg:items-center justify-end z-30 3xs:-space-y-4 lg:space-y-0 ">
        <ProtectedAction>
          <button
          onClick={bookmarkDataHandler}
           className={`btn btn-circle bg-transparent border-none shadow-none transition ease-in delay-100 ${isMatched ?
           'text-red-500 font-bold'
           :
           'text-stone-300 font-light'
           } cursor-pointer`}>
            <CiBookmark />
          </button>
        </ProtectedAction>

        <ProtectedAction>
          <button
          onClick={shareDataHandler} 
          className="btn btn-circle bg-transparent border-none shadow-none text-stone-300 cursor-pointer">
            <CiShare2 />
          </button>
        </ProtectedAction>
        </div>
      </div>
      {/* card body */}
      <div className="w-full flex flex-col items-center justify-start content-start  bg-violet-500/5 backdrop-blur-md  shadow-2xl relative overflow-hidden before:absolute before:inset-0 before:bg-linear-to-tl before:from-fuchsia-900/5 before:via-transparent before:to-rose-700/10 p-3 text-slate-200 rounded-t-none rounded-2xl border border-white/30">
      {/* title */}
        <div className="w-full z-30">
            <h3 className="font-bold line-clamp-2 pr-10 3xs:text-md lg:text-xl">{title}</h3>
        </div>
        {/* image */}
        <div className="my-2 rounded-xl overflow-hidden z-30 w-full h-62.5">
            <img src={thumbnail_url || demoImage } onError={(event)=>event.currentTarget.src = demoImage} alt={title} referrerPolicy="no-referrer"  />
        </div>
        {/* description */}
        <div className="z-30">
            <p className="line-clamp-3 font-light 3xs:text-sm lg:text-base">
                {details}
            </p>
        </div>
        {/* link button */}
        <div className="w-full lg:py-3 font-semibold z-30">
        <Link
        to={`/news/${id}`}
        >
        <span className="text-secondary/80 hover:text-secondary/90 ease-in-out delay-75 transition-all 3xs:text-sm lg:text-base">
            read more
        </span>
        </Link>
        </div>
        {/* divider */}
        <div className="w-full mt-0.5 border-t border-t-white/30"></div>
        {/* rating & reads */}
        <div className="w-full flex items-center justify-between my-1.5">
            <div className="flex items-center space-x-1.5">
                <Rating className='3xs:rating-xs lg:rating-sm' rating={rating.number} />
                <span>{rating.number}</span>
            </div>
            <div className="flex items-center justify-end space-x-2 3xs:text-xs lg:text-base">
                <span>
                    <MdRemoveRedEye />
                </span>
                <span >
                    {total_view}
                </span>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Card;
