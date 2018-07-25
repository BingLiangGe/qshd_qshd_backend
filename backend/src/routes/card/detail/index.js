/**
 * 充值卡
 */
import React, { Component } from 'react';
import Detail from './detail';
import OrderList from './orderList';
import ChargeList from './chargeList';
import OperateList from './operateList';
import s from './detail.less';
import { connect } from 'dva';
import { Radio } from 'antd';

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

class DetailPage extends Component {

    componentWillMount() {
        const { params: { id }, dispatch } = this.props;
        dispatch({
            type: 'cardDetail/querybase',
            payload: id
        });
    }

    componentWillUnmount() {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/reset'
        });
    }

    render() {
        const { detailData, radioValue } = this.props.cardDetail;
        const { dispatch } = this.props;
        return (
            <div className="content-inner">
                <div className={s.main}>
                    <h2>充值卡详情</h2>
                    <Detail detailData={detailData} />
                    <div>
                        <RadioGroup

                            value={radioValue}
                            onChange={e => dispatch({
                                type: 'cardDetail/radioValueChange',
                                payload: {
                                    radioValue: e.target.value
                                }
                            })}
                        >
                            <RadioButton value="order">订单列表</RadioButton>
                            <RadioButton value="charge">充值记录</RadioButton>
                            <RadioButton value="operate">操作记录</RadioButton>
                        </RadioGroup>
                    </div>
                    <div className={radioValue !== 'order' ? s.hide : ''}>
                        <OrderList />
                    </div>
                    <div className={radioValue !== 'charge' ? s.hide : ''}>
                        <ChargeList />
                    </div>
                    <div className={radioValue !== 'operate' ? s.hide : ''}>
                        <OperateList />
                    </div>
                </div>
            </div>
        );
    }
}

export default connect(
    ({ cardDetail }) => ({ cardDetail })
)(DetailPage);
