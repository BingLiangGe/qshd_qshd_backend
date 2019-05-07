import React, { Component } from 'react'
import PropTypes from 'prop-types'
import {
    Tag, Input, Icon,
} from 'antd';
import { TweenOneGroup } from 'rc-tween-one';

class InputEnterTags extends Component {
    constructor(props) {
        super(props)
        this.state = {
            tags: [],
            inputValue: '',
        }
    }

    handleClose = (removedTag) => {
        const { requestLoading } = this.props;
        const tags = this.state.tags.filter(tag => tag !== removedTag);
        if (requestLoading) return
        this.setState({ tags });
        this.props.setTagsValue(tags)
    }

    handleInputChange = (e) => {
        const { regRules } = this.props
        const tar = e.target.value
        this.setState({ inputValue: regRules ? regRules(tar) : tar });
    }

    handleInputConfirm = () => {
        const { inputValue } = this.state;
        let { tags } = this.state;
        if (inputValue && tags.indexOf(inputValue) === -1) {
            tags = [...tags, inputValue];
        }
        this.setState({
            tags,
            inputValue: '',
        });
        this.props.setTagsValue(tags)
    }

    saveInputRef = input => this.input = input

    forMap = (tag) => {
        const tagElem = (
            <Tag
                closable
                onClose={(e) => {
                    e.preventDefault();
                    this.handleClose(tag);
                }}
            >
                {tag}
            </Tag>
        );
        return (
            <span key={tag} style={{ display: 'inline-block' }}>
                {tagElem}
            </span>
        );
    }

    render() {
        const { tags, inputValue } = this.state;
        const { requestLoading } = this.props;
        const tagChild = tags.map(this.forMap);
        return (
            <div>
                <div style={{ marginBottom: 16 }}>
                    <TweenOneGroup
                        enter={{
                            scale: 0.8, opacity: 0, type: 'from', duration: 100,
                            onComplete: (e) => {
                                e.target.style = '';
                            },
                        }}
                        leave={{ opacity: 0, width: 0, scale: 0, duration: 200 }}
                        appear={false}
                    >
                        {tagChild}
                    </TweenOneGroup>
                </div>

                <Input
                    disabled={requestLoading}
                    placeholder="请输入信息"
                    ref={this.saveInputRef}
                    type="text"
                    style={{ width: "100%" }}
                    value={inputValue}
                    onChange={this.handleInputChange}
                    onBlur={this.handleInputConfirm}
                    onPressEnter={this.handleInputConfirm}
                />
            </div>
        );
    }
}

InputEnterTags.propTypes = {
    regRules: PropTypes.func,
    requestLoading: PropTypes.bool,
}

export default InputEnterTags