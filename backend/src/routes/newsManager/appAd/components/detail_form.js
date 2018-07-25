import React, { Component } from 'react';
import { connect } from 'dva';
import { columns } from './table';

const otherDetail = [
  {
    title: '上传人员',
    dataIndex: 'sysUserName',
  },
  {
    title: '广告链接',
    dataIndex: 'url',
  },
  {
    title: '图片',
    dataIndex: 'picture',
    render: (text) => (<img src={text} />)
  }
];

const sty = {
  formWrapper: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginLeft: 40,
  },
  item: {
    padding: '15px 40px 15px',
    fontSize: 12,
    width: '33%',
    minHeight: 94,
  },
  title: {
    fontWeight: '700',
    lineHeight: 2.5,
    fontSize: 12,
    color: '#119dd7',
  }
};

@connect(({ appAd }) => ({ appAd }))
class DetailForm extends Component {

  componentDidMount() {
    this.queryDetail();
  }

  queryDetail = () => {
    const { dispatch, id } = this.props;
    dispatch({
      type: 'appAd/detail',
      payload: id,
    });
  }

  columns = [...columns, ...otherDetail];

  render() {
    const { currentItem } = this.props.appAd;
    return (
      <div style={sty.formWrapper} >
        {
          this.columns.filter(c => c.dataIndex !== 'index' && c.dataIndex !== 'opt').map(c => (
            <div style={sty.item} >
              <label style={sty.title}>{c.title}: </label>
              {c.render ?
                <p>{c.render(currentItem[c.dataIndex])}</p> :
                <p>{currentItem[c.dataIndex]}</p>
              }
            </div>
          ))
        }
      </div>
    );
  }
}

export default DetailForm;
