import { useCallback, useState } from 'react';

import { Draft, freeze, produce } from 'immer';

export type DraftFunction<S> = (draft: Draft<S>) => void;
export type Updater<S> = (arg: S | DraftFunction<S>) => void;
export type ImmerHook<S> = [S, Updater<S>];
//函数签名
/*
  S:代表你传入的值 你不知道传入什么值 所以S就是传入值的类型，这里预测两种 一种是普通值 一种是一个函数执行后啊返回一个值
  ImmerHook<S>: 就是规定返回值的类型 ImmerHook是自己定义的一个type类型 S 还是传入的参数 然后把S传入到ImmerHook是自己定义的一个type类型
                ImmerHook 接收到S 之后返回 一个数组 规定useImmer的返回值必须是一个数组 TS叫元祖 [S,(updater:(draft:S)=>void)=>void] 一个传入的值
                一个set函数 更新器。
 */
// 用一个 unknown 去占位 因为不知道传入的是什么参数  我现在不知道一会就知道了
export function useImmer<S = unknown>(initialValue: S | (() => S)): ImmerHook<S>;

//当不知道传参是什么的时候 把这个传参规定为范型
export function useImmer<T>(initialValue: T) {
  //原始值 不能修改 冻结上,如果传进来是函数就执行，普通值直接附上
  const freezeVal = freeze(
    typeof initialValue === 'function' ? initialValue() : initialValue,
    true,
  );
  const [state, setState] = useState(freezeVal);

  return [
    state,
    useCallback((updater: T | DraftFunction<T>) => {
      if (typeof updater === 'function') {
        setState(produce(updater as DraftFunction<T>));
      } else {
        setState(freeze(updater));
      }
    }, []),
  ];
}
