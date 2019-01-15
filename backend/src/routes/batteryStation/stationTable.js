/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Button, Form, Modal, Input } from 'antd';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import { connect } from "dva";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

export const columns = [
  {
    title: '柜门编号',
    dataIndex: 'serial',
    key: 'serial',
  },
  {
    title: '柜门状态',
    dataIndex: 'status',
    render: v => !v ? '正常' : '故障',
    key: 'status'
  },
  {
    title: '是否有电池',
    dataIndex: 'isBatteryInside',
    render: v => v ? '是' : '否',
    key: 'isBatteryInside'
  },
  {
    title: '电池条码',
    dataIndex: 'barCode',
    key: 'barCode'
  },
  {
    title: '电池容量',
    dataIndex: 'power',
    key: 'power'
  },
  {
    title: '操作',
    dataIndex: 'ctrlType',
    key: 'ctrlType'
  },
];

const sty = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: 20,
  },
  col: {
    flex: '0 0 33%',
    height: 60,
  },
  title: {
    color: '#108ee9',
  },
  text: {
    marginTop: 5,
  },
  textArea: {
    resize: 'none',
  }
};
@connect(({ batteryStation }) => ({ batteryStation }))
@Form.create()
@tableDecorator
class StationTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      defaultQuery: { ...defaultData.query },
      current: 1,
      size: 20,
      reasonContent: "",
    };
    this.queryApi = 'batteryStation/queryDoors';
    this.columns = columns.map(c => c.key === 'ctrlType' ? { ...c, render: this.renderOpt } : c)
  }
  onChanges = (record) => {
    const { dispatch } = this.props;
    this.setState({
      sno: record.cabinetSno,
      mac: record.mac,
      serial: record.serial,
      ctrlType: record.ctrlType,
    })
    dispatch({
      type: 'batteryStation/updateState',
      payload: {
        refundVisible: true,
        refundItem: record,
      }
    });
  };

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'batteryStation/updateState',
      payload: {
        refundVisible: false,
      }
    });
  }

  ok = () => {
    const { dispatch, form: { validateFieldsAndScroll }, batteryStation: { refundItem } } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      this.setState({reasonContent: values.reason})
      dispatch({
        type: 'batteryStation/setCabinet',
        payload: {
          mac: refundItem.mac,
          sno: refundItem.cabinetSno,
          ctrlType: refundItem.ctrlType == 0 ? 1 : 0,
          doors: [
            {
              idx: refundItem.serial
            }
          ],
          reason: values.reason,
          refundVisible: false,
        }
      });
    });
  }

  renderOpt = (text, record) => (
    <Button type="primary" onClick={val => this.onChanges(record)}>
      {record.ctrlType == 0 ? '禁用舱门' : '启用舱门'}
    </Button>

  )

  render() {
    const { batteryStation: { refundVisible, doorList, doorListPagination }, form: { getFieldDecorator }, loading, ...props } = this.props;
    const { current, ctrlType, reasonContent } = this.state;
    return (
      <div>
        <Table
          dataSource={doorList}
          columns={this.columns}
          pagination={getPagination({
            current,
            onChange: this.pageChange,
            total: doorListPagination.total,
            onShowSizeChange: this.pagesizgeChange
          })}
          loading={loading.effects[this.queryApi]}
          {...props}
          rowKey="serial"
        />
        {
          refundVisible ?
            <Modal
              title="原因"
              visible={refundVisible}
              onCancel={this.cancel}
              onOk={this.ok}
            >
              <div style={sty.wrapper}>
                {/*{recolumns.map(c => (*/}
                {/*<div style={sty.col}>*/}
                {/*<p style={sty.title}>{c.title}:</p>*/}
                {/*<p style={sty.text}>{newItem[c.dataIndex]}</p>*/}
                {/*</div>*/}
                {/*))}*/}
                <Form style={{ flex: '0 0 100%' }}>
                  <FormItem label={`${ctrlType === 0 ? "禁用" : "启用"}原因`}>
                    {getFieldDecorator('reason', {
                      initialValue: reasonContent || "",
                      rules: [
                        { required: true, message: `请输入${ctrlType === 0 ? "禁用" : "启用"}原因` },
                        { max: 20, message: '最多只能输入200字' },
                      ]
                    })(
                      <TextArea
                        style={sty.textArea}
                        rows={4}
                        max={5}
                      />
                    )}
                  </FormItem>
                </Form>
              </div>
            </Modal>
            : null
        }

      </div>
    );
  }
}

StationTable.propTypes = {

};

export default StationTable;

