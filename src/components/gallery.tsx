import { ImageCard } from "./card";

//hardcode some stuff for now, will add dynamic loading later
const totalpages = parseInt(import.meta.env.VITE_TOTAL_PAGES);
const thumbHeight = parseInt(import.meta.env.VITE_THUMBNAIL_HEIGHT);

//call the card component in a loop up to max pagenumber
const imageCards: any[] = [];
for (let i = 1; i <= totalpages; i++) {
    imageCards.push(
        <div className="col" key={i}>
            <ImageCard src={i.toString().padStart(2, '0')} total={totalpages} height={thumbHeight} />
        </div>
    );
}

export const Gallery = () => {
    return (
        <div className="album py-5 bg-body-tertiary">
            <div className="container">
                {totalpages === 0 && <p className="text-center">Coming soon.</p>}
                {totalpages > 0 &&
                    <>
                        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
                            {totalpages > 0 && imageCards}
                        </div>
                    </>
                }
            </div>
        </div>
    )
}