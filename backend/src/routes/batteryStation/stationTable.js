/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Button, Form, Modal, Input, Spin, Popconfirm } from 'antd';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import { connect } from "dva";
import Pc from '../../components/permissionControl';
import { api } from '../../services/cardCoupons';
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

  openDoor = (record) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'batteryStation/openDoor',
      payload: {
        barCode: record.barCode,
        door: record.serial,
        sno: record.cabinetSno,
        ctrlType: 1
      }
    });
  }

  ok = () => {
    const { dispatch, form: { validateFieldsAndScroll }, batteryStation: { refundItem } } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      this.setState({ reasonContent: values.reason })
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
    <div>
      <Button type="primary" onClick={val => this.onChanges(record)}>
        {record.ctrlType == 0 ? '禁用舱门' : '启用舱门'}
      </Button>
      {
        !record.isBatteryInside && record.ctrlType == 0 ?
          <Pc url={api.openDoor}>
            <Popconfirm title="确定要开启空仓吗?"
              onConfirm={() => this.openDoor(record)} okText="确定" cancelText="取消">
              <Button type="primary" style={{ marginLeft: "10px" }}>
                开启空仓
            </Button>
            </Popconfirm>
          </Pc> : null
      }
    </div>

  )

  textAreaChange = (e)=> {
    const { form: { setFieldsValue, getFieldsValue } } = this.props;
    const val = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
    e.target.value = val
		setFieldsValue({ reason: val });
  }

  render() {
    const { batteryStation: { refundVisible, doorList, doorListPagination }, form: { getFieldDecorator }, loading, ...props } = this.props;
    const { current, ctrlType, reasonContent } = this.state;
    return (
      <div>
        {
          loading.effects['batteryStation/setCabinet'] || loading.effects['batteryStation/openDoor']
            ? <div style={{ position: "fixed", top: "0", left: "0", width: "100%", height: "100%", zIndex: "999999999999999" }}>
              <Spin tip="请求中..." style={{ position: "fixed", top: "50%", left: "50%", zIndex: "9999999999999999" }}
                spinning={loading.effects['batteryStation/setCabinet'] || loading.effects['batteryStation/openDoor']}
                size="large" className="map_loading_icon"></Spin>
            </div>
            : null
        }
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
              footer={[
                <Button key="back" onClick={this.cancel}>取消</Button>,
                <Button key="submit" type="primary" onClick={this.ok} loading={loading.effects["batteryStation/setCabinet"]}>确定</Button>,
              ]}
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
                        { required: true, message: `请输入${ctrlType === 0 ? "禁用" : "启用"}原因`, whitespace: true },
                        { max: 20, message: '最多只能输入200字' },
                      ]
                    })(
                      <TextArea
                        style={sty.textArea}
                        rows={4}
                        max={5}
                        onChange={this.textAreaChange}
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

