const fileValidation=(file)=>{

    const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'

    ];
    // maximum sizes
    const maxSizes = 5 * 1024 * 1024;
    // checking file types

    if(!allowedTypes.includes(file.type))
        return {success:false, error:'Only JPG, JPEG, PNG and WEBP images are allowed!'}
    // checking file weights
    if (file.size > maxSizes) return { success:false, error:'Image size must not exceed 5 MB!'}

    return {success:true, error:''}
}
export default fileValidation;