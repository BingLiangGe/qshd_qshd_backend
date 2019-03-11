/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import React, { Component } from 'react';
import {Table, Button, message, Form, Input, Modal} from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/cabinetDoorFaultList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import {connect} from "dva";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

export const columns = [
	{
		title: '站点名称',
		key: 'name',
		dataIndex: 'name',
		render: (text, record) => text || "---"
	},
	{
		title: '仓门编号',
		key: 'serial',
		dataIndex: 'serial',
		render: (text, record) => text || "---"
	},
	{
		title: '设置原因',
		key: 'reason',
		dataIndex: 'reason',
		render: (text, record) => text || "---"
	},
	{
		title: '操作人',
		key: 'userName',
		dataIndex: 'userName',
		render: (text, record) => text || "---"
	},
	{
		title: '故障时间',
		key: 'ctime',
		dataIndex: 'ctime',
		render: text => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : '',
	},
	{
		title: '地址',
		key: 'address',
		dataIndex: 'address',
		render: text => text || "---",
	},
	{
		title: '操作',
		key: 'doorEnable',
		dataIndex: 'doorEnable',
	}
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

@connect(({ cabinetDoorFaultList }) => ({ cabinetDoorFaultList }))
@Form.create()
@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			dateText: '处理故障',
			current: 1, size: 20,

		};
		this.queryApi = 'cabinetDoorFaultList/query';
		this.columns = columns.map(c => c.key === 'doorEnable' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};
	onChanges = (record) => {
		const { dispatch } = this.props;
		// dispatch({
		// 	type: 'cabinetDoorFaultList/setCabinet',
		// 	payload: {
		// 		mac: mac,
		// 		ctrlType: 0,
		// 		doors: [
		// 			{
		// 				idx: serial
		// 			}
		// 		]
		// 	}
		// });
    this.setState({
      sno:record.cabinetSno,
      mac:record.mac,
      serial:record.serial,
      ctrlType:record.ctrlType,
    })
    dispatch({
      type: 'cabinetDoorFaultList/updateState',
      payload: {
        refundVisible: true,
        refundItem: record,
      }
    });

	};

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'cabinetDoorFaultList/updateState',
      payload: {
        refundVisible: false,
      }
    });
  }

  ok = () => {
    const { dispatch, form: { validateFieldsAndScroll },cabinetDoorFaultList:{refundItem} } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      dispatch({
        type: 'cabinetDoorFaultList/setCabinet',
        payload: {
          mac: refundItem.mac,
          sno:refundItem.cabinetSno,
          ctrlType: refundItem.ctrlType==0?1:0,
          doors: [
            {
              idx: refundItem.serial
            }
          ],
          reason: values.reason,
          refundVisible:false,
        }
      });
    });
  }



	renderOpt = (text, record) => (
		console.log(record, text),
		<Button type="primary" onClick={val => this.onChanges(record)}>
			{text == 1 ? '设为正常' : ''}
		</Button>

	)

	render() {
		const { select, selectedRowKeys, cabinetDoorFaultList: { list, pagination,refundVisible },form: { getFieldDecorator }, notShow = [], loading, ...props } = this.props;
		const { current } = this.state;
		const rowSelection = select ? {
			onChange: this.onChange,
			selectedRowKeys
		} : null;
		return (
			<div>
				<Table
					dataSource={list}
					columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: pagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="id"
				/>

        <Modal
          title="原因"
          visible={refundVisible}
          onCancel={this.cancel}
          onOk={this.ok}
        >
          <div style={sty.wrapper}>
            <Form style={{ flex: '0 0 100%' }}>
              <FormItem label="启用原因">
                {getFieldDecorator('reason', {
                  rules: [
                    { required: true, message: '请输入启用原因' },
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
			</div>
		);
	}
}

export default IndexTable;

