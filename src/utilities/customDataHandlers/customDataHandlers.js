

export const matchedNews =(currentData, news)=>{
    const matchedDta = currentData.find(item=>
        item?.id === news?.id 
    )
    return matchedDta;
}

export const multiNewsHandler =(currentData, news, setData)=>{
    const product = matchedNews(currentData, news);

    if (product) {
        const matchedItem =
        currentData.map(currentItem=>
            currentItem?.id === news?.id ?
            {...currentItem, quantity: currentItem.quantity +1} : 
            currentItem 
        )
        setData(matchedItem);
        return true;
    }
    setData([...currentData, {...news, quantity:1}])
    return true
}

export const addReadNewsHandler = (currentData, news, setData)=>{
    const productItem = matchedNews(currentData, news);
    if (!productItem) {
        setData([...currentData, news])
        return true;
    }
    return false; 
}

export const removeItemHandler = (currentData, news, setData)=>{
    const matchedData = currentData.filter(
        item=>
            item?.id !== news?.id 
    )
    setData(matchedData);
    return true;

}



