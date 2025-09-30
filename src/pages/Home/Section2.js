import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Pizza from "../../Assets/about/pizza.png";
import Salad from"../../Assets/about/salad.png";
import Delivery from"../../Assets/about/delivery-bike.png";

const mockData = [
    {
        image: Pizza,
        title: "Original",
        paragragh: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
    },
    {
        image: Salad,
        title: "Quality Foods",
        paragragh: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
    },
    {
        image: Delivery,
        title: "Fast Delivery",
        paragragh: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
    },

];

export default function Section2() {
  return (<>
    <section className="about_section">
        <Container>
            <Row>
                <Col ig={{span: 8, offset: 2}} className="text-center">
                <h2>The burger tastes better when you eat it with your family</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                     tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                     quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                     commodo consequat. </p>
                    <Link to ="/" className="btn order_now btn_red">
                    Explore full menu
                    </Link>
                </Col> 
            </Row>
        </Container>
    </section>

    <section className="about_wrapper">
        <Container>
            <Row className="justify-content-md-center">
                {mockData.map((cardData, index) => (
                    <Col md={6} lg={4} className= "mb-4 mb-md-0" key={index} >
                    <div className= "about_box text-center">
                    <div className="about_icon">
                       <img src={cardData.image} className="img-fluid" alt="icon"/>
                    </div>
                    <h4>{cardData.title}</h4>
                    <p>{cardData.paragragh}</p>
                    </div>
                    </Col>
                ))}
            </Row>
        </Container>
    </section>
 </> );
}
