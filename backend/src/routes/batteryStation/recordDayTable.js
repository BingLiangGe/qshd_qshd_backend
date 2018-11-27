/**
 * 设备表格
 */
import React, { Component } from 'react';
import {Table, Button, Popconfirm} from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';

export const columns = [
  {
    title: '月份',
    dataIndex: 'section',
    // render: (text) => (moment(text).format('YYYY-MM-DD')),
    key: 'section'
  },
  {
    title: '电表度数',
    dataIndex: 'electricity',
    render: (text) => text+"Kw·h",
    key: 'electricity'
  },
  {
    title: '用电量',
    dataIndex: 'useElectricity',
    render: (text) => text+"Kw·h",
    key: 'useElectricity'
  },
  {
    title: '操作',
    key: 'opt',
  },
];

@tableDecorator
class RecordTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      defaultQuery: { ...defaultData },
    };
    this.queryApi = 'batteryStation/monthList';
    this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
  }

  onChanges = (sno) => {
    const {dispatch} = this.props;
    alert(sno);
    console.log(sno);

    dispatch({
      type: '',
      payload: {
        sno: sno
      }
    });
  }

  settlement = (sno) =>{
    alert(sno);
  }

  renderOpt = (text, record) => (
      <div>
          {/*<Button  type="primary" onClick={val => this.onChanges(record.sno)}>*/}
            {/*日记录*/}
          {/*</Button>*/}
        <Link to={`/batteryStation/day/${record.sno}`}>日记录</Link>
        {/*{(record.orderBaseListDto && record.orderBaseListDto.status === 4) && (*/}
        {/*)}*/}
      </div>,
      <div> <Button  type="primary" onClick={val => this.settlement(record.sno)} >
        结算
      </Button></div>
  )

  render() {
    const { batteryStation: { list, pagination }, notShow = [],loading, ...props } = this.props;
    const { current } = this.state;
    // const showColumns = columns.map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
    return (
      <div>
        <Table
          dataSource={list}
          // columns={this.getColumns(showColumns.filter(c => !notShow.includes(c.key)))}
          columns={this.columns}
          pagination={getPagination({
            current,
            onChange: this.pageChange,
            total: pagination.total,
            onShowSizeChange: this.pagesizgeChange
          })}
          loading={loading.effects[this.queryApi]}
          {...props}
          rowKey="sno"
        />
      </div>
    );
  }
}

RecordTable.propTypes = {

};

export default RecordTable;

