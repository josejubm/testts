import React, { useState } from 'react';
import {
    Masthead,
    MastheadMain,
    MastheadBrand,
    MastheadContent,
    Page,
    PageSection,
    PageSectionVariants,
    Nav,
    NavList,
    NavItem,
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Gallery,
    GalleryItem,
    Title,
    Button,
    TextInput,
    Badge,
    Toolbar,
    ToolbarContent,
    ToolbarItem,
    Divider,
    Flex,
    FlexItem,
    MastheadLogo,
    Brand
} from '@patternfly/react-core';
import {
    ShoppingCartIcon,
    UserIcon,
    SearchIcon,
    StarIcon
} from '@patternfly/react-icons';
import '@patternfly/react-core/dist/styles/base.css';

const AmazonLikeHomepage = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const [cartItems, setCartItems] = useState(0);

    const onDropdownToggle = (isOpen) => {
        setIsDropdownOpen(isOpen);
    };

    const onDropdownSelect = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const onSearchChange = (value) => {
        setSearchValue(value);
    };

    const addToCart = () => {
        setCartItems(cartItems + 1);
    };

    // Book data
    const featuredBooks = [
        {
            id: 1,
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            price: 12.99,
            rating: 4.5,
            image: 'https://m.media-amazon.com/images/I/71FTb9X6wsL._AC_UF1000,1000_QL80_.jpg'
        },
        {
            id: 2,
            title: 'To Kill a Mockingbird',
            author: 'Harper Lee',
            price: 10.50,
            rating: 4.8,
            image: 'https://m.media-amazon.com/images/I/71FxgtFKcQL._AC_UF1000,1000_QL80_.jpg'
        },
        {
            id: 3,
            title: '1984',
            author: 'George Orwell',
            price: 9.99,
            rating: 4.7,
            image: 'https://m.media-amazon.com/images/I/81StSOpmkjL._AC_UF1000,1000_QL80_.jpg'
        },
        {
            id: 4,
            title: 'Pride and Prejudice',
            author: 'Jane Austen',
            price: 8.25,
            rating: 4.6,
            image: 'https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg'
        }
    ];

    const dealsOfTheDay = [
        {
            id: 5,
            title: 'The Hobbit',
            author: 'J.R.R. Tolkien',
            price: 9.99,
            originalPrice: 14.99,
            rating: 4.9,
            image: 'https://m.media-amazon.com/images/I/710+HcoP38L._AC_UF1000,1000_QL80_.jpg'
        },
        {
            id: 6,
            title: 'Harry Potter and the Sorcerer\'s Stone',
            author: 'J.K. Rowling',
            price: 7.49,
            originalPrice: 11.49,
            rating: 4.8,
            image: 'https://m.media-amazon.com/images/I/81m1s4wIPML._AC_UF1000,1000_QL80_.jpg'
        }
    ];

    const renderRating = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <StarIcon
                    key={i}
                    style={{ color: i <= rating ? '#FFA41C' : '#D2D2D2' }}
                />
            );
        }
        return stars;
    };

    const Header = (
        <Masthead>
            <MastheadMain>
                <MastheadBrand>
                    <MastheadLogo >
                        <Brand src={'../../assets/images/LogoHT-v1.png'} heights={{ default: '36px' }} />
                    </MastheadLogo>
                </MastheadBrand>
            </MastheadMain>


        </Masthead>
    );

  


    const Navigation = (
        <Nav variant="horizontal" theme="dark">
            <NavList>
                <NavItem>Best Sellers</NavItem>
                <NavItem>New Releases</NavItem>
                <NavItem>Fiction</NavItem>
                <NavItem>Non-Fiction</NavItem>
                <NavItem>Children's Books</NavItem>
                <NavItem>Textbooks</NavItem>
                <NavItem>Deals</NavItem>
            </NavList>
        </Nav>
    );

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            padding: '5px'
        }}>



            <PageSection style={{ padding: '0.5rem' }}>
                {Header}
            </PageSection>



            <PageSection variant={PageSectionVariants.dark} style={{ padding: '0.5rem' }}>
                {Navigation}
            </PageSection>

            <PageSection style={{
                background: 'linear-gradient(to right, #588bcaff, #44b414ff)',
                padding: '2rem',
                color: 'white',

            }}>
                <Title headingLevel="h1" size="2xl" >Welcome APEI<spam style={{ color: 'green' }}> BOOK</spam></Title>
                <p>Discover your next favorite book</p>

            </PageSection>

            <PageSection>
                <Title headingLevel="h2" size="xl">Deals of the Day</Title>
                <Gallery hasGutter>
                    {dealsOfTheDay.map(book => (
                        <GalleryItem key={book.id} style={{ maxWidth: '300px' }}>
                            <Card isHoverable>
                                <CardHeader>
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        style={{
                                            height: '200px',
                                            width: '100%',
                                            objectFit: 'contain',
                                            margin: '0 auto',
                                            padding: '1rem'
                                        }}
                                    />
                                </CardHeader>
                                <CardBody>
                                    <Title headingLevel="h3" size="lg">{book.title}</Title>
                                    <p>by {book.author}</p>
                                    <div className="pf-u-mb-sm">
                                        {renderRating(book.rating)}
                                    </div>
                                    <p>
                                        <span style={{ color: '#B12704', fontWeight: 'bold' }}>${book.price.toFixed(2)}</span>
                                        {book.originalPrice && (
                                            <span style={{ textDecoration: 'line-through', color: '#565959', marginLeft: '0.5rem' }}>
                                                ${book.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </p>
                                </CardBody>
                                <CardFooter>
                                    <Button variant="primary" onClick={addToCart}>Add to Cart</Button>
                                </CardFooter>
                            </Card>
                        </GalleryItem>
                    ))}
                </Gallery>
            </PageSection>

            <Divider />

            <PageSection>
                <Title headingLevel="h2" size="xl">Featured Books</Title>
                <Gallery hasGutter>
                    {featuredBooks.map(book => (
                        <GalleryItem key={book.id} style={{ maxWidth: '300px' }}>
                            <Card isHoverable>
                                <CardHeader>
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        style={{
                                            height: '200px',
                                            width: '100%',
                                            objectFit: 'contain',
                                            margin: '0 auto',
                                            padding: '1rem'
                                        }}
                                    />
                                </CardHeader>
                                <CardBody>
                                    <Title headingLevel="h3" size="lg">{book.title}</Title>
                                    <p>by {book.author}</p>
                                    <div className="pf-u-mb-sm">
                                        {renderRating(book.rating)}
                                    </div>
                                    <p style={{ fontWeight: 'bold', color: '#B12704' }}>
                                        ${book.price.toFixed(2)}
                                    </p>
                                </CardBody>
                                <CardFooter>
                                    <Button variant="primary" onClick={addToCart}>Add to Cart</Button>
                                </CardFooter>
                            </Card>
                        </GalleryItem>
                    ))}
                </Gallery>
            </PageSection>

            <PageSection variant={PageSectionVariants.darker} style={{ padding: '2rem' }}>
                <Flex>
                    <FlexItem>
                        <Title headingLevel="h3" size="md">Get to Know Us</Title>
                        <p>About Us</p>
                        <p>Careers</p>
                        <p>Press Releases</p>
                    </FlexItem>
                    <FlexItem>
                        <Title headingLevel="h3" size="md">Make Money with Us</Title>
                        <p>Sell products</p>
                        <p>Sell on BookStore</p>
                        <p>Become an Affiliate</p>
                    </FlexItem>
                    <FlexItem>
                        <Title headingLevel="h3" size="md">Payment Products</Title>
                        <p>BookStore Business Card</p>
                        <p>Shop with Points</p>
                        <p>Reload Your Balance</p>
                    </FlexItem>
                    <FlexItem>
                        <Title headingLevel="h3" size="md">Let Us Help You</Title>
                        <p>Your Account</p>
                        <p>Your Orders</p>
                        <p>Shipping Rates & Policies</p>
                    </FlexItem>
                </Flex>
            </PageSection>

        </div>
    );
};

export default AmazonLikeHomepage;