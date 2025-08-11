import movies from "../data/movies";

export default function Movies() {

   
    return (
        <div className="flex flex-col justify-center items-center gap-8">
            <h1 className="font-bold text-[40px] mt-[69px]" >Movie List Section</h1>
          {movies.map((item) => (
            <div
              key={item.title}
              className="flex rounded-lg shadow-lg p-4 w-[400px] h-[250px]"
            >
              
              <img
                src={item.image}
                alt={item.title}
                className="w-[102px] h-[100px] object-cover rounded-md mr-4 mt-4"
              />
    
              <div className="space-y-2">
                <p className="text-[18px] font-medium">Title: {item.title}</p>
                <p className="text-[18px] font-medium ">Year: {item.year}</p>
                <p className="text-[18px] font-medium ">Runtime: {item.runtime}</p>
                <div className="flex gap-1 items-center">
                    <span className="text-[18px] font-medium">Genres:</span>
                    {item.genres.map((genre) => (
                <span
                    key={genre}
                    className="bg-[#EAAC99] text-black text-[12px] px-2 py-1 rounded-full font-medium"
                    >
                    {genre}
                    </span>
                     ))}
                    </div>

                <p className="text-[18px] font-medium ">IMDB Ratings: {item.imdbRating}</p>
                <p className="text-[18px] font-medium ">IMDB Votes: {item.imdbVotes}</p>
              </div>
            </div>
          ))}
        </div>
      );
    }
