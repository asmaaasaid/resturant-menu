import Card from 'react-bootstrap/Card';
import NotFound from './NotFound';
const MenuItems = ({menuList}) => {
  return (
    <>
    {
      menuList.length >=1 ? (menuList.map((item)=>{
        return (
          <div key={item.id} className=" mb-3 border-0 rounded-2 shadow d-flex justify-content-between  p-3">
            <Card.Img variant="top" src={item.imgUrl} className=" w-25 rounded" />
            <Card.Body className='text-capitalize ms-5 pt-3'>
              <Card.Title className="main-color">{item.title}</Card.Title>
              <span className="second-color badge mt-3">{item.price}</span>
            </Card.Body>
          </div>
        );
    
        
      })) : <NotFound/>
    }
    </>
    
  )
}

export default MenuItems