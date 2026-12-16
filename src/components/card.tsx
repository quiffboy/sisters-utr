//import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Suspense, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

const fullSizeImageWidth = 1200; //parseInt(import.meta.env.VITE_FULL_SIZE_WIDTH);
const srcImageUrl = "https://cf-assets.myheartland.co.uk/sisters-scrapbook/"; //import.meta.env.VITE_SRC_IMAGE_URL;

export const ImageCard = ({ src, total, height }: { src: string; total: number; height: number }) => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <div className="card shadow-sm">
                <a onClick={handleShow} style={{ cursor: 'pointer' }}>
                    <img
                        src={`${srcImageUrl}${src}.jpg?height=${height}`}
                        className="card-img-top"
                        alt={`Page ${parseInt(src)}`}
                    />
                </a>
                <div className="card-body px-2">
                    <div className="d-flex justify-content-between align-items-center">
                        <small className="text-body-tertiary">Page {parseInt(src)} <span className='d-none d-lg-inline-block'>/ {total}</span></small>
                        <div className="btn-group">
                            <Button onClick={handleShow} variant="outline-secondary" className="btn-sm">
                                View hi-res <span className='d-none d-xl-inline-block'>version</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>


            <Modal
                show={show}
                onHide={handleClose}
                size="xl"
            >
                <Modal.Header closeButton>
                    <Modal.Title className='heading text-uppercase fs-4'>Page {parseInt(src)} / {total}</Modal.Title>
                </Modal.Header>
                <Modal.Body className='p-0 m-0'>

                    <Suspense fallback={
                        <div className='text-center'>
                            <div className="my-4 mx-auto spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    }>
                        <img
                            src={`${srcImageUrl}${src}.jpg?width=${fullSizeImageWidth}`}
                            alt={`Page ${parseInt(src)}`}
                            className="w-100 h-auto"
                        />
                    </Suspense>

                </Modal.Body>
            </Modal>

        </>
    )
}