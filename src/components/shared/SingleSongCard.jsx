// import {useContext} from "react";
// import songContext from "../../contexts/songContext";

const SingleSongCard = (prop) => {
    // const {currentSong, setCurrentSong} = useContext(songContext);
    console.log(prop)
    return (
        <div
            className="flex hover:bg-gray-900 hover:bg-opacity-60 p-2 rounded-sm"
            onClick={() => {
                prop.setSound(prop.item.track)
            }}
        >
            <div
                className="w-12 h-12 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${prop.item.thumbnail})`,
                }}
            ></div>
            <div className="flex w-full">
                <div className="flex justify-center  flex-col pl-4 w-5/6">
                    <div className="text-gray-500 font-semibold cursor-pointer hover:underline">
                        {prop.item.name}
                    </div>
                    <div className="text-xs text-gray-400 cursor-pointer hover:underline">
                        {prop.item.artist.firstName} 
                    </div>
                </div>
                <div className="w-1/6 flex items-center justify-center text-gray-500 font-semibold">
                    <div>3:44</div>
                </div>
            </div>
        </div>
    );
};

export default SingleSongCard;