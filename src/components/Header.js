import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import NotFound from './NotFound';


const Header = ({filterFunction , allUniqeCat}) => {
  const onClickFilter = (filteredCat)=>{
    filterFunction(filteredCat)
  }
  return (
   <>
    <div className='text-center text-capitalize my-3'>
        <ButtonGroup aria-label="Basic example">
        {
          allUniqeCat.length >= 1 ? (
            allUniqeCat.map((catItem)=>{
              return(
                  <Button key={Math.random()} onClick={()=>{onClickFilter(catItem)}}
                   className='second-color text-capitalize btn-hover'>{catItem}</Button>
              )
            })
          ) : <NotFound/>
        }
        </ButtonGroup>
    
    </div>
   </>
  )
}

export default Header