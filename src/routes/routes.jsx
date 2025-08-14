import { lazy } from 'react';

import { ClusterIcon, ColumnsIcon, HomeIcon, NetworkIcon, OutlinedCommentIcon, TableIcon, UsersIcon } from '@patternfly/react-icons';

const InvenTopology = lazy(() => import('../pages/awx-inventory/inventory-topology'));

const UsersPage = lazy(() => import('../pages/users/UsersPage'));
const LoginPage= lazy(() => import('../pages/auth/LoginPage'));

const Homepage  = lazy(() => import('../pages/books/home-page'));

export const routes = [
  {
    path: '/',
    element: <div>Service Now Page</div>,
    name: 'Main Dashboard',
    icon: <HomeIcon />,
  },
     {
    path: '/fullinventory',
    element: <h1> PAGINA DEL INVENTARIO</h1>,
    name: 'Full Inventory ',
    icon: <ClusterIcon/>,
  },
   {
    path: '/Inventory',
    element: <InvenTopology/>,
    name: 'Inventarios AWX',
    icon: <ColumnsIcon/>,
    children: [
      {
        path: '/Inventory/all',
        element: <h1> hoklma </h1> ,
        name: 'Topologia',
      },
    ]
  }, 
  {
    path: '/users',
    element: <UsersPage />,
    name: 'Usuarios',
    icon: <UsersIcon />,
  },
  {
    path: '/books',
    element: <Homepage/>,
    name: 'BOOK',
    icon: <UsersIcon />,
  },
  {
    path: '/login',
    element: <LoginPage/>,
  }
];