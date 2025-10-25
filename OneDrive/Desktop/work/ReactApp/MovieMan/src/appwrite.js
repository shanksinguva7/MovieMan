const DATABASE_ID =     import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID =     import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const PROJECT_ID =     import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client= new Client()
.setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(PROJECT_ID)

export const updateSearch= async (search, movie) => {
    try{
        const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.equal('search', search ),
        ]);
        if(result.document.length >0){
            const doc = result.document[0];
            await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
                count: doc.count +1
            } );
        }
        else{
            await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {search, count:1, movie_id: movie.id, poster_url: `http://image.tmdb.org/t/p/w500${movie.poseter_path}`} );
        }
    }
    catch(error){
        console.error(error);
    }
}

export const TrendingMovies = async()=>{
    try{
        const result  = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [ Query.orderDesc('count'), Query.limit(10) ] );
            return result.document;
    }
    catch(error){
        console.error(error);
    }
}