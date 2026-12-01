

export const matchedNews =(currentData, news)=>{
    const matchedData = currentData.find(item=>
        item?.id === news?.id 
    )
    return matchedData;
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
        return 'increased';
    }
    setData([...currentData, {...news, quantity:1}])
    return 'added'
}

export const addReadNewsHandler = (currentData, news, setData)=>{
    const productItem = matchedNews(currentData, news);
    if (!productItem) {
        setData([...currentData, news])
        return 'added';
    }
    else {
        const matchedItem = currentData.filter(
            item =>
                item?.id !== news?.id
        )
        setData(matchedItem)
        return 'remove'
    }
}

export const removeItemHandler = (currentData, news, setData)=>{
    const matchedData = currentData.filter(
        item=>
            item?.id !== news?.id 
    )
    setData(matchedData);
    return 'success';

}

export const removeAllHandler = setData=>{
    setData([])
    return 'success'
}



