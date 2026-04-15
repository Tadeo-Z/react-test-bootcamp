import { useState } from 'react';
import { Form, Table, InputNumber, Select, Radio, DatePicker, Button, Checkbox, ConfigProvider, theme } from 'antd';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';

interface IRegister {
  id: number;
  question: boolean;
  answer: string;
  platform: string;
  money: number;
  dates: Date[];
}

function App() {
  const [isWinning, setIsWinning] = useState<boolean>(false);
  const [dataSource, setDataSource] = useState<IRegister[]>([]);
  const [form] = Form.useForm();

  const onFinish = (values: IRegister) => {

    const newEntry: IRegister = {
      id: Date.now(),
      question: values.question,
      answer: values.answer,
      platform: values.platform || 'No platform :(',
      money: Number(values.money),
      dates: values.dates || []
    };

    setDataSource([...dataSource, newEntry]);
    Swal.fire('Saved', 'The entry has been added succesfully', 'success');
    form.resetFields();
    setIsWinning(false);
  }

  const onFinishFailed = (errorInfo: any) => {
    console.log('Detected errors: ', errorInfo);
    Swal.fire({
      title: 'Incompleted form',
      text: 'Check the fields with errors',
      confirmButtonColor: '#1890ff'
    })
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    {
      title: 'Is he winning?', dataIndex: 'question', key: 'question',
      render: (val: boolean) => (val ? 'Yes' : 'No')
    },
    { title: 'Answer', dataIndex: 'answer', key: 'answer' },
    { title: 'Platform', dataIndex: 'platform', key: 'platform' },
    {
      title: 'Money', dataIndex: 'money', key: 'money',
      render: (val: number) => `$${val}`
    },
    {
      title: 'Range dates', dataIndex: 'dates', key: 'dates',
      render: (dates: Date[] = []) => (dates.length > 0)
        ? `${dayjs(dates[0]).format('DD/MM/YYYY')} - ${dayjs(dates[1]).format('DD/MM/YYYY')}`
        : 'No dates :('
    }
  ]

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#1890ff',
          colorTextBase: '#ffffff',
        }
      }}
    >
      <Form
        form={form}
        layout='vertical'
        style={{ maxWidth: 600, padding: '20px' }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item label="Question" name="question" valuePropName='checked' rules={[
          { required: true, message: 'You should mark this option' }
        ]}
        >
          <Checkbox
            checked={isWinning}
            onChange={(e) => setIsWinning(e.target.checked)}
          >
            Are you winning Son?
          </Checkbox>
        </Form.Item>

        <Form.Item label="Answer" name="answer" rules={[{ required: true, message: 'Select an answer' }]}>
          <Radio.Group disabled={!isWinning}>
            <Radio value="Yes">Yes Dad</Radio>
            <Radio value="No">No Dad</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item label="Platform" name="platform">
          <Select
            placeholder="Where are you playing?"
            options={[
              { value: 'Pc', label: 'PC' },
              { value: 'Console', label: 'Console' },
              { value: 'Mobile', label: 'Mobile' },
            ]}
          />
        </Form.Item>

        <Form.Item label="Money on bank (USD)" name="money"
          rules={[
            {
              required: true,
              message: 'Plese enter an amount'
            },
            {
              type: 'number',
              transform: (value) => Number(value),
              message: 'The value must be a number'
            },
            {
              pattern: /^\d{1,3}(\.\d{1,2})?$/,
              message: '3 integers and 2 decimals'
            }
          ]}
        >
          <InputNumber<string>
            min='0'
            max='999.99'
            precision={2}
            step={0.01}
            stringMode
            placeholder='000.00'
          />
        </Form.Item>

        <Form.Item label="Work dates" name="dates">
          <DatePicker.RangePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item shouldUpdate>
          {() => {
            const question = form.getFieldValue('question');
            const answer = form.getFieldValue('answer');
            const money = form.getFieldValue('money');
            
            const hasErrors = form.getFieldsError().some(({ errors }) => errors.length > 0);
            const isInvalid = hasErrors || !question || !answer || !money;

            return (
              <Button type="primary" htmlType='submit' disabled={isInvalid}>Save</Button>
            )
          }}
        </Form.Item>
      </Form>

      <div style={{ marginTop: '40px' }}>
        <h2>Records</h2>
        <Table
          dataSource={dataSource}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </div>
    </ConfigProvider>
  )
}

export default App