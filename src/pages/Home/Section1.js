import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Burger from "../../Assets/hero/hero-2.png";
import { Link } from 'react-router-dom';

export default function Section1() {
  return (
   <section className= "hero_section">
    <Container>
        <Row>
            <Col ig={7} className="mb-5 mb-lg-0">
            <div className="position-relative">
                <img src={Burger} className="img-fluid" alt="Hero"/>
                <div className="price_badge">
                  <div className="badge_text">
                    <h4 className="h4_xs">Only</h4>
                    <h4 className="h3_lg">Rs.699</h4>
                    
                  </div>
                </div>
            </div>
            </Col>
<Col lg={5}>
   <div className="hero_text text_center">
     <h1 className="text-white">New Burger</h1>
     <h2 className="text-white">With Onion</h2>
     <p className="text-white pt-2 pb-4">
     Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
     Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
     Ut enim ad minim veniam, quis nostrud exercitation ullamco 
     laboris nisi ut aliquip ex ea commodo consequat.
     </p>
     <Link to="/" className="btn order_now">
     Order Now
     </Link>
   </div>
</Col>
        </Row>
    </Container>
    </section>
  )
}
