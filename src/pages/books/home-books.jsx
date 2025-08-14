import React, { useMemo, useState } from 'react'
import {
  Page,
  PageSection,
  Masthead,
  MastheadBrand,
  MastheadContent,
  MastheadMain,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
  Button,
  TextInput,
  Dropdown,
  DropdownList,
  DropdownItem,
  MenuToggle,
  Brand,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Gallery,
  Title,
  Flex,
  FlexItem,
  Divider,
  Stack,
  StackItem,
  Grid,
  GridItem
} from '@patternfly/react-core'
import {
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
  StarIcon,
  BarsIcon
} from '@patternfly/react-icons'

import pfIcon from '../../assets/images/apei.jpeg';
import { LockIcon } from 'lucide-react';

import handleLogout from '../../utils/keycloak-auth';
import { getusername } from '../../utils/keycloak';
 
const sampleBooks = [
  {
    id: 1,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    price: 12.99,
    originalPrice: 19.99,
    rating: 4.8,
    reviews: 45231,
    cover: 'https://m.media-amazon.com/images/I/710+HcoP38L._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 2,
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    price: 14.99,
    originalPrice: 22.99,
    rating: 4.9,
    reviews: 87654,
    cover: 'https://m.media-amazon.com/images/I/81m1s4wIPML._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 3,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 9.99,
    originalPrice: 15.99,
    rating: 4.7,
    reviews: 34256,
    cover: 'https://m.media-amazon.com/images/I/71FxgtFKcQL._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 4,
    title: '1984',
    author: 'George Orwell',
    price: 8.49,
    originalPrice: 12.99,
    rating: 4.6,
    reviews: 29876,
    cover: 'https://m.media-amazon.com/images/I/81StSOpmkjL._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 5,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 7.99,
    originalPrice: 14.99,
    rating: 4.5,
    reviews: 23145,
    cover: 'https://m.media-amazon.com/images/I/71FTb9X6wsL._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 6,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 6.99,
    originalPrice: 10.99,
    rating: 4.8,
    reviews: 38765,
    cover: 'https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg'
  }
];

const featuredBooks = [
  {
    id: 7,
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    price: 15.49,
    rating: 4.8,
    reviews: 134567,
    cover: 'https://m.media-amazon.com/images/I/813HjdVYCrL._SL1500_.jpg'
  },
  {
    id: 8,
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 13.99,
    rating: 4.7,
    reviews: 98765,
    cover: 'https://m.media-amazon.com/images/I/91lslnZ-btL._SY466_.jpg'
  },
  {
    id: 9,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 16.99,
    rating: 4.9,
    reviews: 87654,
    cover: 'https://m.media-amazon.com/images/I/81bGKUa1e0L._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 10,
    title: 'It Ends with Us',
    author: 'Colleen Hoover',
    price: 12.99,
    rating: 4.8,
    reviews: 112345,
    cover: 'https://m.media-amazon.com/images/I/71EwoNQypZL._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 11,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 11.99,
    rating: 4.6,
    reviews: 76543,
    cover: 'https://m.media-amazon.com/images/I/71ls-I6A5KL._SY466_.jpg'
  },
  {
    id: 11,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 11.99,
    rating: 4.6,
    reviews: 76543,
    cover: 'https://m.media-amazon.com/images/I/71ls-I6A5KL._SY466_.jpg'
  },
  {
    id: 11,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 11.99,
    rating: 4.6,
    reviews: 76543,
    cover: 'https://m.media-amazon.com/images/I/71ls-I6A5KL._SY466_.jpg'
  },
];


function Stars({ rating }) {
  const stars = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const filled = i < Math.floor(rating)
      const half = i < rating && !filled
      const opacity = filled ? 1 : half ? 0.6 : 0.25
      return (
        <StarIcon key={i} style={{ opacity, width: 16, height: 16 }} />
      )
    })
  }, [rating])
  return (
    <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsXs' }}>
      {stars}
    </Flex>
  )
}

function BookCard({ book, showDiscount = false, onAdd }) {
  const discount = showDiscount && book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0

  return (
    <Card isSelectable isRounded isFullHeight>
      <CardHeader>
        <CardTitle style={{ fontSize: 14, lineHeight: 1.2 }}>{book.title}</CardTitle>
      </CardHeader>
      <CardBody>
        <div style={{ aspectRatio: '2 / 3', overflow: 'hidden', borderRadius: 6, marginBottom: 8 }}>
          <img
            src={book.cover || '/placeholder.svg'}
            alt={book.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ color: 'var(--pf-v5-global--palette--black-600)', fontSize: 13, marginBottom: 6 }}>
          {book.author}
        </div>
        <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsXs' }} style={{ marginBottom: 6 }}>
          <Stars rating={book.rating} />
          <span style={{ fontSize: 12, color: 'var(--pf-v5-global--palette--black-600)' }}>
            ({book.reviews.toLocaleString()})
          </span>
        </Flex>
        <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsSm' }} style={{ marginBottom: 10 }}>
          <Title headingLevel="h3" style={{ fontSize: 18 }}>${book.price.toFixed(2)}</Title>
          {discount > 0 && (
            <>
              <span style={{ textDecoration: 'line-through', fontSize: 13, color: 'var(--pf-v5-global--palette--black-600)' }}>
                ${book.originalPrice.toFixed(2)}
              </span>
              <Badge isRead> {discount}% off </Badge>
            </>
          )}
        </Flex>
        <Button variant="primary" isBlock onClick={onAdd}>Add to cart</Button>
      </CardBody>
    </Card>
  )
}

export default function BookstoreHomepage() {
  const [cartItems, setCartItems] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [isAcctOpen, setIsAcctOpen] = useState(false)

  const addToCart = () => setCartItems((c) => c + 1)

  const header = (
    <Masthead style={{ padding: '0.5rem 1rem', background: '#ffffff' }}>
      <MastheadMain>
        {/* Logo a la izquierda */}
        <MastheadBrand>
          <a href="/">
            <Brand
              src={pfIcon}
              alt="BookStore"
              style={{ maxHeight: 50 }}
            />
          </a>
        </MastheadBrand>
      </MastheadMain>

      {/* Toolbar principal con flex */}
      <MastheadContent>
        <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }} style={{ width: '100%', paddingRight: '40px' }}>

          {/* Buscador centrado */}
          <FlexItem grow={{ default: 'grow' }}>
            <Flex justifyContent={{ default: 'justifyContentCenter' }}>
              <FlexItem style={{ maxWidth: 400, width: '600px' }}>
                <TextInput
                  value={searchQuery}
                  onChange={(_e, v) => setSearchQuery(v)}
                  type="text"
                  aria-label="Search for books, authors, or genres"
                  placeholder="Search for books, authors, or genres..."
                />
              </FlexItem>
              <FlexItem>
                <Button variant="primary">
                  <SearchIcon />
                </Button>
              </FlexItem>
            </Flex>
          </FlexItem>

          {/* Carrito + Usuario a la derecha */}
          <FlexItem>
            <Flex spaceItems={{ default: 'spaceItemsMd' }} alignItems={{ default: 'alignItemsCenter' }}>
              {/* Carrito */}
              <Button variant="plain" aria-label="cart">
                <ShoppingCartIcon />
                {cartItems > 0 && (
                  <Badge isRead>{cartItems}</Badge>
                )}
              </Button>

              {/* Usuario */}
              <Dropdown
                isOpen={isAcctOpen}
                onOpenChange={setIsAcctOpen}
                toggle={(toggleRef) => (
                  <MenuToggle
                    ref={toggleRef}
                    onClick={() => setIsAcctOpen((o) => !o)}
                    variant="plain"
                    aria-label="account"
                  >
                    <UserIcon style={{ marginRight: 6 }} /> Hola, {getusername()}
                  </MenuToggle>
                )}
              >
                <DropdownList >
                  <DropdownItem key="signin">cuenta</DropdownItem>
                  <DropdownItem key="create">configuracion</DropdownItem>
                  <DropdownItem key="orders">tus pedidos</DropdownItem>
                  <DropdownItem key="lists" onClick={handleLogout} > <span style={{ color: 'red' }}>Salir </span>

                  </DropdownItem>
                </DropdownList>
              </Dropdown>
            </Flex>
          </FlexItem>

        </Flex>
      </MastheadContent >
    </Masthead >
  );

  return (
    <div style={{
      background: '#F2F2F2',
      padding: '0.2rem',
      color: 'dark',

    }}>

      {header}

      <PageSection variant="darker" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Toolbar isStatic>
          <ToolbarContent>
            <ToolbarGroup spaceItems={{ default: 'spaceItemsMd' }}>
              <ToolbarItem>
                <Button variant="tertiary">
                  <BarsIcon style={{ marginRight: 6 }} /> All
                </Button>
              </ToolbarItem>
              {['Best Sellers', 'New Releases', 'Fiction', 'Non-Fiction', "Children's", 'Deals'].map((c) => (
                <ToolbarItem key={c}>
                  <Button variant="link">{c}</Button>
                </ToolbarItem>
              ))}
            </ToolbarGroup>
          </ToolbarContent>
        </Toolbar>
      </PageSection>

      {/* Hero Banner */}
      <PageSection variant="light"
        style={{
          background: 'linear-gradient(to right, #003366, #87BB62)',
          padding: '2rem',
          color: 'white',
          borderRadius: '5px'

        }}>
        <Stack hasGutter>
          <StackItem>
            <Title headingLevel="h1" size="4xl">Descubre Tu Próximo Libro Favorito</Title>
          </StackItem>
          <StackItem>
            <Title headingLevel="h2" size="xl" style={{ opacity: 0.9 }}>Millones de títulos a tu alcance</Title>
          </StackItem>
        </Stack>
      </PageSection>

      {/* Today's Deals */}
      <PageSection isWidthLimited>
        <Flex alignItems={{ default: 'alignItemsCenter' }} justifyContent={{ default: 'justifyContentFlexStart' }} spaceItems={{ default: 'spaceItemsMd' }} style={{ marginBottom: 16 }}>
          <Title headingLevel="h2" size="3xl">Ofertas de hoy</Title>
          <Badge isAcctOpen>Tiempo Limitado</Badge>
        </Flex>
        <Gallery hasGutter minWidths={{ default: '100%', md: 'calc(50% - 16px)', lg: 'calc(33% - 16px)', xl: 'calc(25% - 16px)', '2xl': 'calc(16.6% - 16px)' }}>
          {sampleBooks.map((b) => (
            <BookCard key={b.id} book={b} showDiscount onAdd={addToCart} />
          ))}
        </Gallery>
      </PageSection>

      {/* Featured Books */}
      <PageSection variant="light" isWidthLimited>
        <Title headingLevel="h2" size="3xl" style={{ marginBottom: 16 }}>Libros destacados</Title>
        <Gallery hasGutter minWidths={{ default: '100%', md: 'calc(50% - 16px)', lg: 'calc(33% - 16px)', xl: 'calc(20% - 16px)' }}>
          {featuredBooks.map((b) => (
            <BookCard key={b.id} book={b} onAdd={addToCart} />
          ))}
        </Gallery>
      </PageSection>

      {/* Footer */}
      <Divider />

      <PageSection style={{
        background: '#003366',
        padding: '2rem',
        color: 'white',

      }}>


        <Grid hasGutter>
          <GridItem span={12} md={3}>
            <Title headingLevel="h3" size="lg">Conocenos</Title>
            <Stack hasGutter style={{ marginTop: 8 }}>
              {['Acerca de ApeiBook', 'Comunicados de prensa'].map((i) => (
                <StackItem key={i}><a href="#" style={{ color: '#FFFFFF' }}>{i}</a></StackItem>
              ))}
            </Stack>
          </GridItem>
          <GridItem span={12} md={3}>
            <Title headingLevel="h3" size="lg">Métodos de pago</Title>
            <Stack hasGutter style={{ marginTop: 8 }}>
              {['debito', 'Tarjeta de tienda ApeiBook', 'Tarjetas de regalo', 'Métodos de pago Ayuda'].map((i) => (
                <StackItem key={i}><a href="#" style={{ color: '#FFFFFF' }}>{i}</a></StackItem>
              ))}
            </Stack>
          </GridItem>
          <GridItem span={12} md={3}>
            <Title headingLevel="h3" size="lg">Deja que te ayudemos</Title>
            <Stack hasGutter style={{ marginTop: 8 }}>
              {['Tu cuenta', 'Tus órdenes', 'Tarifas y Políticas de envío', 'Devoluciones y reemplazos'].map((i) => (
                <StackItem key={i}><a href="#" style={{ color: '#FFFFFF' }}>{i}</a></StackItem>
              ))}
            </Stack>
          </GridItem>
        </Grid>
        <Divider style={{ marginTop: 24, marginBottom: 16 }} />
        <Flex justifyContent={{ default: 'justifyContentCenter' }}>
          <span style={{ color: 'var(--pf-v5-global--palette--black-500)' }}>
            © 2025 ApeiBook ,Inc. Todos los derechos reservados.
          </span>
        </Flex>
      </PageSection>

    </div>
  )
}
