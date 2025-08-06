import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

export const NavComponent = ({searchFilter}) => {
  const [searchValue,setSearchValue] = useState('');
  const onSearch = ()=>{
    searchFilter(searchValue);
    setSearchValue('');
  }
  return (
    <Navbar expand="lg" className="second-color">
      <Container >
        <Navbar.Brand href="#" className='text-capitalize text-light  fs-3'>menu 4U</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search for recipe"
              className="me-2 bg-transparent border-light input-search text-light"
              aria-label="Search"
              onChange={(e)=>setSearchValue(e.target.value)}
              value={searchValue}
            />
            <Button onClick={()=>onSearch()} variant="outline-light ">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
