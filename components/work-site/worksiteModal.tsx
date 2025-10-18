import { Button, Divider, Input, Modal, Text, Textarea } from '@nextui-org/react';
import React, { useState, useEffect } from 'react';
import { Flex } from '../styles/flex';
import { WorkSiteData } from '../../pages/work-sites';

interface WorksiteModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (data: WorkSiteData) => void;
  initialData?: WorkSiteData;
  readOnly?: boolean;
}

export const WorksiteModal = ({ visible, onClose, onSubmit, initialData, readOnly }: WorksiteModalProps) => {
  const [formData, setFormData] = useState<WorkSiteData>(
    initialData || { name: '', location: '', note: '', startDate: '', endDate: '' }
  );

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (field: keyof WorkSiteData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    if (onSubmit) onSubmit(formData);
    onClose();
  };

  return (
    <Modal closeButton open={visible} onClose={onClose} width="600px">
      <Modal.Header>
        <Text h4>
          {readOnly ? 'Worksite Details' : initialData ? 'Edit Worksite' : 'Add New Worksite'}
        </Text>
      </Modal.Header>
      <Divider css={{ my: '$5' }} />
      <Modal.Body>
        <Flex direction="column" css={{ gap: '$8' }}>
          <Input
            label="Worksite Name"
            bordered
            fullWidth
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            readOnly={readOnly}
          />
          <Input
            label="Location"
            bordered
            fullWidth
            value={formData.location}
            onChange={(e) => handleChange('location', e.target.value)}
            readOnly={readOnly}
          />
          <Textarea
            label="Note"
            bordered
            fullWidth
            value={formData.note}
            onChange={(e) => handleChange('note', e.target.value)}
            readOnly={readOnly}
          />
          <Input
            label="Start Date"
            bordered
            fullWidth
            type="date"
            value={formData.startDate?.slice(0, 10) || ''}
            onChange={(e) => handleChange('startDate', e.target.value)}
            readOnly={readOnly}
          />
          <Input
            label="End Date"
            bordered
            fullWidth
            type="date"
            value={formData.endDate?.slice(0, 10) || ''}
            onChange={(e) => handleChange('endDate', e.target.value)}
            readOnly={readOnly}
          />
        </Flex>
      </Modal.Body>
      {!readOnly && (
        <>
          <Divider css={{ my: '$5' }} />
          <Modal.Footer>
            <Button auto onClick={handleSubmit}>
              {initialData ? 'Update' : 'Add Worksite'}
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal>
  );
};
