/**
 * 收费价格组件
 */
import React, { Component } from 'react';
import { Input, Button, Icon, message } from 'antd';
import _ from 'lodash';

const styles = {
    input: {
        display: 'inline-block',
        width: '7em'
    },
    icon: {
        marginRight: '.5em'
    },
    label: {
        margin: '0 5px'
    },
    li: {
        marginBottom: '5px'
    },
    but: {
        position: 'absolute',
        right: '-65px',
        top: '2px'
    }
};

class AddItem extends Component {
    constructor(props, context) {
        super(props, context);

        this.defaultState = {
            rules: [
                { price: 0, num: 0 },
            ]
        };

        this.state = { ...this.defaultState };
        if (props.defaultValue && props.defaultValue.length) {
            this.state.rules = props.defaultValue;
        }
    }

    // componentWillReceiveProps(nextProps) {
    // 	if (!nextProps.unit) this.setState(this.defaultState);
    // }

    getRules() {
        return this.state.rules.map(r => {
            const price = parseFloat(r.price);
            const num = parseFloat(r.num);
            return { price, num, id: r.id };
        });
    }

    setRules(rules) {
        this.setState({ rules: _.cloneDeep(rules) });
    }

    add = () => {
        this.setState({
            rules: this.state.rules.concat({ price: 0, num: 0 })
        });
    }

    remove(index) {
        const { rules } = this.state;
        if (rules.length < 2) {
            message.warning('至少需要一个收费价格');
            return;
        }
        this.setState({
            rules: rules.filter((r, i) => i !== index)
        });
    }

    ruleChange(e, index) {
        const { name, value } = e.target;
        // const val = parseFloat(value);
        // if (isNaN(val)) {
        // 	message.error('请输入合法的数字');
        // 	return;
        // }
        const rules = this.state.rules.map((r, i) => i === index ? { ...r, [name]: value } : r);
        this.setState({ rules }, this.validate);
    }

    validate() {
        const { statusChange, type } = this.props;
        const { rules } = this.state;
        let status = null;
        statusChange(rules.find(r => {
            let { num, price } = r;
            if (type === 1) {
                status = !/^[0-9]{1,5}([.]\d{1,2})?$/.test(price) ? '请输入合法的数字, 小于10万, 最多两位小数' : null;
            } else {
                status = !/^\+?[1-9][0-9]{0,5}$/.test(price) ? '天数只能是小于10万的正整数' : null;
            }

            if (!status) {
                status = !/^\+?[1-9][0-9]{0,5}$/.test(num) ? '单位只能是小于10万的正整数' : null;
            }
            if (!status && (num === 0 || price === 0)) {
                status = '单价或者单位不可以为0';
            }
            return status;
        }) ? status : null);
    }

    renderRule() {
        const { type } = this.props;
        return this.state.rules.map((r, i) => (
            <li style={styles.li}>
                <Icon
                    type="minus-circle-o"
                    className="cursor"
                    onClick={() => this.remove(i)}
                    style={styles.icon}
                />
                {type === 1 ? null : <label style={styles.label}>满</label>}
                <Input
                    name="price"
                    value={String(r.price).replace(/[^0-9\.]/ig, "")}
                    placeholder="请输入价格"
                    style={styles.input}
                    onChange={e => this.ruleChange(e, i)}
                />
                <label style={styles.label}>{type === 1 ? '元/' : '天,赠送'}</label>
                <Input
                    name="num"
                    value={String(r.num).replace(/[^0-9\.]/ig, "")}
                    placeholder="请输入单位"
                    style={styles.input}
                    onChange={e => this.ruleChange(e, i)}
                />
                <span style={styles.label}>天</span>
            </li>
        ));
    }

    render() {
        const { style } = this.props;
        return (
            <div style={style}>
                <ul key="ul">{this.renderRule()}</ul>
                <Button key="but" onClick={this.add} style={styles.but} icon="plus" className="opt-but">添加</Button>
            </div>
        );
    }
}

export default AddItem;
