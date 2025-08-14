import {
  PageSection,
  Button,
  Label,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  MenuToggle,
  OverflowMenu,
  OverflowMenuGroup,
  OverflowMenuItem,
  Pagination,
  Icon
} from '@patternfly/react-core';
import {
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td
} from '@patternfly/react-table';
import { AddCircleOIcon, EditIcon, TrashIcon, FilterIcon, SortAmountDownIcon } from '@patternfly/react-icons';
import { useState, useEffect } from 'react';
import { getUsers } from '../../api/usersFetchAPI';

//import { UserAddModal } from './UsersAddModal'; 

// Constantes para columnas y datos iniciales
const DEFAULT_COLUMNS = ['ID', 'Nombre', 'Rol', 'Usuario', 'Contraseña', 'Acciones'];

const UsersTable = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [columns] = useState(DEFAULT_COLUMNS); // Eliminada la mutabilidad innecesaria
  const [rows, setRows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        const data = await getUsers();
        setRows(data);
      } catch (err) {
        console.error('Error al obtener los usuarios:', err);
        setError('Error al cargar los usuarios');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleModalToggle = () => setIsModalOpen(!isModalOpen);

  const handleSetPage = (_, newPage) => setPage(newPage);
  const handlePerPageSelect = (_, newPerPage) => {
    setPerPage(newPerPage);
    setPage(1);
  };

  const renderPagination = (variant) => (
    <Pagination
      itemCount={rows.length}
      page={page}
      perPage={perPage}
      onSetPage={handleSetPage}
      onPerPageSelect={handlePerPageSelect}
      variant={variant}
    />
  );

  // Función para manejar la eliminación de un usuario
  const handleDeleteUser = (userId) => {
    // Implementar lógica de eliminación aquí
    console.log('Eliminar usuario:', userId);
  };

  // Función para manejar la edición de un usuario
  const handleEditUser = (userId) => {
    // Implementar lógica de edición aquí
    console.log('Editar usuario:', userId);
  };

  if (isLoading) {
    return <div>Cargando usuarios...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <PageSection>
      <Toolbar>
        <ToolbarContent>
          <ToolbarItem>
            <OverflowMenu breakpoint="md">
              <OverflowMenuItem>
                <MenuToggle icon={<FilterIcon />}>Filtrar</MenuToggle>
              </OverflowMenuItem>

              <OverflowMenuItem>
                <MenuToggle variant="plain" aria-label="Ordenar columnas">
                  <SortAmountDownIcon />
                </MenuToggle>
              </OverflowMenuItem>

              <OverflowMenuGroup groupType="button">
                <OverflowMenuItem>
                  <Button 
                    variant="primary" 
                    icon={<AddCircleOIcon />}
                    onClick={handleModalToggle}
                  >
                    Agregar Nuevo
                  </Button>
                </OverflowMenuItem>

                <OverflowMenuItem>
                  <Button variant="link" onClick={handleModalToggle}>
                    Gestionar columnas
                  </Button>
                </OverflowMenuItem>
              </OverflowMenuGroup>
            </OverflowMenu>
          </ToolbarItem>
          <ToolbarItem variant="pagination">
            {renderPagination('top')}
          </ToolbarItem>
        </ToolbarContent>
      </Toolbar>

      <Table aria-label="Tabla de usuarios">
        <Thead>
          <Tr>
            {columns.map((column, index) => (
              <Th key={`column-${index}`}>{column}</Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {rows.length > 0 ? (
            rows.slice((page - 1) * perPage, page * perPage).map((user) => (
              <Tr key={`user-${user.id}`}>
                <Td>{user.id}</Td>
                <Td>{user.name}</Td>
                <Td>
                  <Label color={user.role === 'admin' ? 'green' : 'blue'}>
                    {user.role || 'usuario'}
                  </Label>
                </Td>
                <Td>{user.username}</Td>
                <Td>{user.password ? '••••••••' : 'sin contraseña'}</Td>
                <Td>
                  <Button 
                    variant="plain" 
                    aria-label="Editar" 
                    onClick={() => handleEditUser(user.id)}
                  >
                    <Icon status="warning">
                      <EditIcon />
                    </Icon>
                  </Button>
                  <Button 
                    variant="plain" 
                    aria-label="Eliminar" 
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    <Icon status="danger">
                      <TrashIcon />
                    </Icon>
                  </Button>
                </Td>
              </Tr>
            ))
          ) : (
            <Tr>
              <Td colSpan={columns.length} style={{ textAlign: 'center' }}>
                No hay usuarios disponibles
              </Td>
            </Tr>
          )}
        </Tbody>
      </Table>

      {rows.length > 0 && renderPagination('bottom')}
    </PageSection>
  );
};

export default UsersTable;