import { Card,  Col, Container, Image, Row } from "react-bootstrap"
import antmanImage from "../assets/images/superhero/antman.jpg"
import avengerImage from "../assets/images/superhero/avenger.jpg"
import batmanImage from "../assets/images/superhero/batman.jpg"
import robinhoodImage from "../assets/images/superhero/robinhood.jpg"
import spidermanImage from "../assets/images/superhero/spiderman-cover.jpg"
import supermanImage from "../assets/images/superhero/superman.jpg"

const Superhero = () => {
    return (
        <div>
            <Container>
                <br />
                <h1 className="text-white">SUPERHERO MOVIE</h1>
                <br/>
                <Row>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={spidermanImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">spideman no way home</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>

                    </Col>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={antmanImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">antman</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>

                    </Col>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={avengerImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">avengers</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>
                    </Col>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={robinhoodImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">robinhood</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>
                    </Col>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={batmanImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">batman</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>
                    </Col>
                    <Col md={4} className="movieWrapper" id="superhero">
                        <Card className="movieImage ">
                            <Image src={supermanImage} alt="antman" className="images" />
                            <div className="bg-dark ">
                                <div className="text-white p-2 m-1">
                                    <Card.Title className="text-center">superman</Card.Title>
                                    <Card.Text className="text-left">
                                        THIS IS WIDER CARD WITH NATURAL LEAD IN TO ADDISIONAL content
                                    </Card.Text>
                                    <Card.Text className="text-left">last updated 3 mins ago</Card.Text>
                                </div>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>

    )
}

export default Superhero