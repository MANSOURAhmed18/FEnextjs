import React, { useState } from 'react';
import { Button, Input, Table, Text } from '@nextui-org/react';
import { Flex } from '../styles/flex';
import { Box } from '../styles/box';
import { WorkSiteData } from '../../pages/work-sites';
import { WorksiteModal } from './worksiteModal';

interface WorkSitesProps {
  workSites: WorkSiteData[];
  onAdd?: (data: WorkSiteData) => void;
  onEdit?: (data: WorkSiteData) => void;
  onDelete?: (id: string) => void;
}

export const WorkSites = ({ workSites, onAdd, onEdit, onDelete }: WorkSitesProps) => {
  const [searchValue, setSearchValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingWorksite, setEditingWorksite] = useState<WorkSiteData | null>(null);

  const openAddModal = () => {
    setEditingWorksite(null);
    setModalVisible(true);
  };

  const openEditModal = (worksite: WorkSiteData) => {
    setEditingWorksite(worksite);
    setModalVisible(true);
  };

  const columns = [
    { name: 'ID', uid: '_id' },
    { name: 'Name', uid: 'name' },
    { name: 'Location', uid: 'location' },
    { name: 'Status', uid: 'status' },
    { name: 'Actions', uid: 'actions' },
  ];

  const filteredWorkSites = workSites.filter((w) =>
    w.name.toLowerCase().includes(searchValue.toLowerCase()) ||
    w.location.toLowerCase().includes(searchValue.toLowerCase())
  );

  const renderCell = (workSite: WorkSiteData, columnKey: React.Key) => {
    switch (columnKey) {
      case '_id':
        return <Text>{workSite._id}</Text>;
      case 'name':
        return <Text b>{workSite.name}</Text>;
      case 'location':
        return <Text>{workSite.location}</Text>;
      case 'status':
        const status =
          workSite.endDate && new Date(workSite.endDate) < new Date()
            ? 'Completed'
            : 'Active';
        return (
          <Text css={{ color: status === 'Active' ? '$success' : '$warning' }}>
            {status}
          </Text>
        );
      case 'actions':
        return (
          <Flex css={{ gap: '$4' }}>
            
            <Button size="xs" auto flat color="primary" onClick={() => openEditModal(workSite)}>
              Edit
            </Button>
            <Button
              size="xs"
              auto
              flat
              color="error"
              onClick={() => workSite._id && onDelete && onDelete(workSite._id)}
            >
              Delete
            </Button>
          </Flex>
        );
      default:
        return <Text>{(workSite as any)[columnKey]}</Text>;
    }
  };

  return (
    <Box css={{ px: '$12', mt: '$8', '@xsMax': { px: '$10' } }}>
      <Flex css={{ gap: '$8' }}>
          <Button auto onClick={openAddModal}>Add Worksite</Button>
          <Input
            clearable
            placeholder="Search work sites..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            css={{ minWidth: '200px' }}
          />
        </Flex>
      <Flex justify="between" align="center" wrap="wrap" css={{ gap: '$8', mb: '$8' }}>
        <Text h3>Work Sites Management</Text>
        
      </Flex>

      <Table aria-label="Work sites table" css={{ height: 'auto', minWidth: '100%' }} selectionMode="none">
        <Table.Header columns={columns}>
          {(column) => (
            <Table.Column key={column.uid} hideHeader={column.uid === 'actions'} align={column.uid === 'actions' ? 'center' : 'start'}>
              {column.name}
            </Table.Column>
          )}
        </Table.Header>
        <Table.Body items={filteredWorkSites}>
          {(item) => (
            <Table.Row key={item._id}>
              {(columnKey) => <Table.Cell>{renderCell(item, columnKey)}</Table.Cell>}
            </Table.Row>
          )}
        </Table.Body>
      </Table>

      {modalVisible && (
        <WorksiteModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          initialData={editingWorksite || undefined}
          onSubmit={(data) => {
            if (editingWorksite) {
              onEdit && onEdit({ ...editingWorksite, ...data });
            } else {
              onAdd && onAdd(data);
            }
          }}
        />
      )}
    </Box>
  );
};
