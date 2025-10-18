import {Button, Input, Table, Text, Badge} from '@nextui-org/react';
import React, {useState} from 'react';
import { Flex } from '../styles/flex';
import { Box } from '../styles/box';

export const Employees = () => {
   const [searchValue, setSearchValue] = useState('');

   // Mock data
   const employees = [
      {id: 1, name: 'Ahmed Ben Ali', role: 'Driver', phone: '+216 20 123 456', status: 'Available'},
      {id: 2, name: 'Mohamed Trabelsi', role: 'Operator', phone: '+216 20 234 567', status: 'Assigned'},
      {id: 3, name: 'Fatima Sassi', role: 'Supervisor', phone: '+216 20 345 678', status: 'Available'},
      {id: 4, name: 'Youssef Hamdi', role: 'Worker', phone: '+216 20 456 789', status: 'On Leave'},
   ];

   const columns = [
      {name: 'ID', uid: 'id'},
      {name: 'NAME', uid: 'name'},
      {name: 'ROLE', uid: 'role'},
      {name: 'PHONE', uid: 'phone'},
      {name: 'STATUS', uid: 'status'},
      {name: 'ACTIONS', uid: 'actions'},
   ];

   const renderCell = (employee: any, columnKey: React.Key) => {
      switch (columnKey) {
         case 'id':
            return <Text>{employee.id}</Text>;
         case 'name':
            return <Text b>{employee.name}</Text>;
         case 'role':
            return <Text>{employee.role}</Text>;
         case 'phone':
            return <Text>{employee.phone}</Text>;
         case 'status':
            const statusColorMap: any = {
               Available: 'success',
               Assigned: 'primary',
               'On Leave': 'warning',
            };
            return (
               <Badge color={statusColorMap[employee.status]} variant="flat">
                  {employee.status}
               </Badge>
            );
         case 'actions':
            return (
               <Flex justify="center" align="center">
                  <Button size="xs" color="primary" auto flat>
                     Edit
                  </Button>
                  <Button size="xs" color="error" auto flat css={{ml: '$4'}}>
                     Delete
                  </Button>
               </Flex>
            );
         default:
            return <Text>{employee[columnKey]}</Text>;
      }
   };

   return (
      <Box css={{px: '$12', mt: '$8', '@xsMax': {px: '$10'}}}>
         {/* Header */}
         <Flex
            justify="between"
            align="center"
            wrap="wrap"
            css={{
               gap: '$8',
               mb: '$8',
            }}
         >
            <Text h3>Employees Management</Text>
            <Button auto color="primary">
               Add New Employee
            </Button>
         </Flex>

         {/* Search Bar */}
         <Flex
            css={{gap: '$8', mb: '$6'}}
            align="center"
            wrap="wrap"
         >
            <Input
               clearable
               placeholder="Search employees..."
               value={searchValue}
               onChange={(e) => setSearchValue(e.target.value)}
               css={{flex: 1, minWidth: '280px'}}
            />
         </Flex>

         {/* Table */}
         <Table
            aria-label="Employees table"
            css={{
               height: 'auto',
               minWidth: '100%',
            }}
            selectionMode="none"
         >
            <Table.Header columns={columns}>
               {(column) => (
                  <Table.Column
                     key={column.uid}
                     hideHeader={column.uid === 'actions'}
                     align={column.uid === 'actions' ? 'center' : 'start'}
                  >
                     {column.name}
                  </Table.Column>
               )}
            </Table.Header>
            <Table.Body items={employees}>
               {(item) => (
                  <Table.Row key={item.id}>
                     {(columnKey) => (
                        <Table.Cell>{renderCell(item, columnKey)}</Table.Cell>
                     )}
                  </Table.Row>
               )}
            </Table.Body>
         </Table>
      </Box>
   );
};